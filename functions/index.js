"use strict";

const crypto = require("node:crypto");
const { onRequest } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const logger = require("firebase-functions/logger");
const admin = require("firebase-admin");
const Stripe = require("stripe");

admin.initializeApp();
const db = admin.firestore();

const STRIPE_SECRET_KEY = defineSecret("STRIPE_SECRET_KEY");
const STRIPE_WEBHOOK_SECRET = defineSecret("STRIPE_WEBHOOK_SECRET");

const PRO_STATUSES = ["active", "trialing"];

function createLicenseKey() {
  return `cb_live_${crypto.randomBytes(18).toString("hex")}`;
}

function periodEndMs(subscription) {
  const seconds =
    subscription.current_period_end ||
    subscription.items?.data?.[0]?.current_period_end ||
    0;
  return seconds ? Math.floor(seconds * 1000) : 0;
}

async function findLicenseBySubscription(subscriptionId) {
  if (!subscriptionId) return null;
  const snapshot = await db
    .collection("licenses")
    .where("subscriptionId", "==", subscriptionId)
    .limit(1)
    .get();
  return snapshot.empty ? null : snapshot.docs[0];
}

async function writeLicense(licenseKey, data) {
  await db
    .collection("licenses")
    .doc(licenseKey)
    .set(
      {
        ...data,
        updatedAt: Math.floor(Date.now()),
      },
      { merge: true }
    );
}

async function linkInstall(installId, licenseKey) {
  if (!installId) return;
  await db
    .collection("installs")
    .doc(installId)
    .set(
      {
        licenseKey,
        updatedAt: Math.floor(Date.now()),
      },
      { merge: true }
    );
}

async function handleCheckoutCompleted(stripe, session) {
  const installId = session.client_reference_id || "";
  const customerId = typeof session.customer === "string" ? session.customer : "";
  const subscriptionId =
    typeof session.subscription === "string" ? session.subscription : "";
  const email =
    session.customer_details?.email || session.customer_email || "";

  if (!subscriptionId) {
    logger.warn("checkout.session.completed without subscription", {
      sessionId: session.id,
    });
    return;
  }

  const subscription = await stripe.subscriptions.retrieve(subscriptionId);
  const existing = await findLicenseBySubscription(subscriptionId);
  const licenseKey = existing ? existing.id : createLicenseKey();

  await writeLicense(licenseKey, {
    plan: "pro",
    status: subscription.status,
    customerId: customerId || subscription.customer || "",
    subscriptionId,
    installId,
    email,
    expiresAt: periodEndMs(subscription),
    createdAt: existing ? existing.get("createdAt") || Math.floor(Date.now()) : Math.floor(Date.now()),
  });

  await linkInstall(installId, licenseKey);

  logger.info("License provisioned", { licenseKey, installId, subscriptionId });
}

async function handleSubscriptionChange(subscription) {
  const doc = await findLicenseBySubscription(subscription.id);
  if (!doc) {
    logger.warn("Subscription change for unknown subscription", {
      subscriptionId: subscription.id,
    });
    return;
  }
  await writeLicense(doc.id, {
    plan: "pro",
    status: subscription.status,
    customerId: subscription.customer || doc.get("customerId") || "",
    expiresAt: periodEndMs(subscription),
  });
  logger.info("Subscription updated", {
    licenseKey: doc.id,
    status: subscription.status,
  });
}

async function handleSubscriptionDeleted(subscription) {
  const doc = await findLicenseBySubscription(subscription.id);
  if (!doc) return;
  await writeLicense(doc.id, {
    plan: "free",
    status: "canceled",
    expiresAt: periodEndMs(subscription),
  });
  logger.info("Subscription canceled", { licenseKey: doc.id });
}

async function processStripeEvent(stripe, event) {
  switch (event.type) {
    case "checkout.session.completed":
      await handleCheckoutCompleted(stripe, event.data.object);
      break;
    case "customer.subscription.created":
    case "customer.subscription.updated":
      await handleSubscriptionChange(event.data.object);
      break;
    case "customer.subscription.deleted":
      await handleSubscriptionDeleted(event.data.object);
      break;
    default:
      logger.info("Unhandled Stripe event", { type: event.type });
  }
}

exports.processStripeEvent = processStripeEvent;

exports.stripeWebhook = onRequest(
  {
    region: "europe-west1",
    secrets: [STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET],
    cors: false,
  },
  async (req, res) => {
    if (req.method !== "POST") {
      res.set("Allow", "POST");
      res.status(405).send("Method Not Allowed");
      return;
    }

    const stripe = new Stripe(STRIPE_SECRET_KEY.value());
    const signature = req.headers["stripe-signature"];

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        req.rawBody,
        signature,
        STRIPE_WEBHOOK_SECRET.value()
      );
    } catch (err) {
      logger.error("Webhook signature verification failed", {
        message: err.message,
      });
      res.status(400).send(`Webhook Error: ${err.message}`);
      return;
    }

    try {
      await processStripeEvent(stripe, event);
      res.json({ received: true });
    } catch (err) {
      logger.error("Webhook handler error", {
        type: event.type,
        message: err.message,
      });
      res.status(500).send("Internal handler error");
    }
  }
);
