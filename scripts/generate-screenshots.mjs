import path from "node:path";
import fs from "node:fs";
import { chromium } from "playwright";

const root = process.cwd();
const outDir = path.join(root, "store-assets");
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir);
}

const browser = await chromium.launch({ headless: true });

async function takeScreenshots() {
  console.log("Generating 1280x800 screenshots...");
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  
  // 1. Main Dashboard
  await page.goto(`file://${path.join(root, "newtab.html")}`);
  await page.waitForTimeout(1000); // Wait for background and clock
  await page.screenshot({ path: path.join(outDir, "screenshot-1-dashboard.png") });
  console.log("Screenshot 1 created.");

  // 2. Settings Drawer
  await page.click("#settingsOpen");
  await page.waitForTimeout(500); // Wait for animation
  await page.screenshot({ path: path.join(outDir, "screenshot-2-settings.png") });
  console.log("Screenshot 2 created.");

  // 3. Focus Mode
  await page.click("#settingsClose");
  await page.waitForTimeout(500);
  await page.click("#pomodoroStart");
  await page.click("#focusToggle");
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, "screenshot-3-focus.png") });
  console.log("Screenshot 3 created.");

  await page.close();
}

async function createPromoTile() {
  console.log("Generating 440x280 Promo Tile...");
  const page = await browser.newPage({ viewport: { width: 440, height: 280 } });
  
  // Create a nice HTML for the promo tile
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&display=swap" rel="stylesheet">
        <style>
          body {
            margin: 0;
            padding: 0;
            width: 440px;
            height: 280px;
            background: linear-gradient(135deg, #f8f5ef, #d8ece8);
            font-family: 'Outfit', sans-serif;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            color: #1c1a17;
          }
          h1 {
            font-size: 42px;
            margin: 0 0 10px 0;
            color: #136c62;
          }
          p {
            font-size: 18px;
            margin: 0;
            opacity: 0.8;
          }
          .icon {
            width: 64px;
            height: 64px;
            margin-bottom: 20px;
            background: #136c62;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 32px;
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <div class="icon">CB</div>
        <h1>Ciao Bellezza</h1>
        <p>A positive, minimalist new tab.</p>
      </body>
    </html>
  `;
  
  await page.setContent(html);
  await page.waitForTimeout(500); // Wait for fonts to load
  await page.screenshot({ path: path.join(outDir, "promo-tile.png") });
  console.log("Promo tile created.");
  
  await page.close();
}

try {
  await takeScreenshots();
  await createPromoTile();
} catch (err) {
  console.error("Error generating assets:", err);
} finally {
  await browser.close();
}
