# Ciao Bellezza — Backend entitlement (Cloud Functions + Stripe)

Questa cartella contiene la Cloud Function che collega i pagamenti Stripe a Firestore.
È il pezzo che sblocca il Pro in modo sicuro: il client legge le licenze da Firestore,
ma solo questo backend (Admin SDK) può scriverle.

## Architettura

1. L'utente apre il Checkout dall'estensione (Stripe Payment Link) con
   `client_reference_id = installId` e l'email precompilata.
2. Stripe completa l'abbonamento e invia un webhook a `stripeWebhook`.
3. La funzione verifica la firma, genera una license key `cb_live_...` e scrive:
   - `licenses/{licenseKey}`: `{ plan, status, customerId, subscriptionId, installId, email, expiresAt }`
   - `installs/{installId}`: `{ licenseKey }`
4. L'estensione, al lancio, legge `installs/{installId}` -> `licenses/{key}` e sblocca il Pro
   se lo stato è `active` o `trialing`. Nessuna chiave da incollare a mano.
5. Eventi `customer.subscription.updated/deleted` aggiornano stato e scadenza.

## Requisiti

- Piano Firebase **Blaze** (le Cloud Functions richiedono billing attivo).
- Node 20.

## Deploy

```bash
cd functions
npm install

# Imposta i secret (NON committarli):
firebase functions:secrets:set STRIPE_SECRET_KEY
firebase functions:secrets:set STRIPE_WEBHOOK_SECRET

# Deploy
firebase deploy --only functions
```

Dopo il deploy ottieni l'URL HTTPS della funzione (region `europe-west1`), ad esempio:
`https://europe-west1-ciao-bellezza-3829.cloudfunctions.net/stripeWebhook`

## Setup Stripe automatico (live)

Dopo il deploy, lo script `scripts/stripe-setup-live.sh` crea in un colpo solo prodotto,
prezzi (€1,99/mese, €14,99/anno), Payment Link subscription, Customer Portal e webhook:

```bash
bash scripts/stripe-setup-live.sh "https://europe-west1-ciao-bellezza-3829.cloudfunctions.net/stripeWebhook"
```

Richiede una chiave Stripe **live con permessi di scrittura** (la restricted key attuale non basta).
Lo script stampa i Payment Link da incollare in `BILLING_CONFIG` (`app.js`) e il `whsec_...` da
impostare come secret. In alternativa, segui i passi manuali qui sotto.

## Configurazione Stripe

1. Dashboard Stripe → Developers → Webhooks → Add endpoint.
2. URL = URL della funzione.
3. Eventi da inviare:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Copia il `Signing secret` (`whsec_...`) e impostalo come `STRIPE_WEBHOOK_SECRET`.
5. Crea due Payment Link (mensile/annuale) in modalità **subscription** e incollali
   nei campi `stripeMonthlyLink` / `stripeYearlyLink` dell'estensione
   (o in `BILLING_CONFIG` dentro `app.js`).

## Test locale

```bash
firebase emulators:start --only functions,firestore
stripe listen --forward-to localhost:5001/ciao-bellezza-3829/europe-west1/stripeWebhook
stripe trigger checkout.session.completed
```
