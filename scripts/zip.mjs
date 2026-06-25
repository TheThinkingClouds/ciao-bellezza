import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const dist = path.join(root, "dist");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
const out = path.join(dist, `ciao-bellezza-${manifest.version}.zip`);

fs.mkdirSync(dist, { recursive: true });
if (fs.existsSync(out)) fs.rmSync(out);

const files = [
  "manifest.json",
  "newtab.html",
  "styles.css",
  "i18n.js",
  "app.js",
  "popup.html",
  "popup.js",
  "assets",
  "_locales"
];

execFileSync("zip", ["-r", out, ...files, "-x", ".*", "-x", "**/.*"], {
  cwd: root,
  stdio: "inherit"
});
console.log(`Created ${out}`);
