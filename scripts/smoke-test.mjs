import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});

await page.route("https://firestore.googleapis.com/**", async (route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({
      name: "projects/ciao-bellezza-mvp/databases/(default)/documents/licenses/cb_live_testlicense123",
      fields: {
        status: { stringValue: "active" },
        plan: { stringValue: "pro" },
        expiresAt: { integerValue: String(Date.now() + 1000 * 60 * 60 * 24 * 30) },
        customerId: { stringValue: "cus_test" }
      }
    })
  });
});

await page.goto(`file://${path.join(root, "newtab.html")}`);
await page.waitForSelector("#settingsOpen");
await page.click("#settingsOpen");
await page.waitForSelector("#settingsDrawer.open");

await page.selectOption("#clockType", "analog");
await page.selectOption("#languageChoice", "en");
await page.selectOption("#themeMode", "dark");
await page.click('[data-tab="content"]');
await page.click("#showQuote");
await page.click('[data-tab="search"]');
await page.selectOption("#searchEngine", "duckduckgo");
await page.click('[data-tab="pro"]');
await page.fill("#billingEmail", "test@example.com");
await page.fill("#licenseKey", "cb_live_testlicense123");
await page.click(".developer-settings summary");
await page.fill("#firebaseProjectIdInput", "ciao-bellezza-mvp");

const visible = await page.locator("#proStatus").isVisible();
const analogVisible = await page.locator("#analogClock").isVisible();
const drawerOpen = await page.locator("#settingsDrawer.open").count();

await browser.close();

if (errors.length) {
  throw new Error(`Browser errors:\n${errors.join("\n")}`);
}
if (!visible || !analogVisible || !drawerOpen) {
  throw new Error("Smoke test failed: expected settings/pro/analog UI state was not visible.");
}

console.log("Ciao Bellezza smoke test passed.");
