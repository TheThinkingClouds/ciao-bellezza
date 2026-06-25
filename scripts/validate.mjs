import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const required = [
  "manifest.json",
  "newtab.html",
  "styles.css",
  "i18n.js",
  "app.js",
  "popup.html",
  "popup.js",
  "assets/icons/icon.svg",
  "assets/wallpapers/alba.svg",
  "assets/wallpapers/giardino.svg",
  "assets/wallpapers/mare.svg",
  "assets/wallpapers/notte.svg",
  "assets/wallpapers/carta.svg"
];

for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) {
    throw new Error(`Missing required file: ${file}`);
  }
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
if (manifest.manifest_version !== 3) throw new Error("manifest_version must be 3");
if (manifest.default_locale !== "en") throw new Error("default_locale must be en");
if (!manifest.chrome_url_overrides?.newtab) throw new Error("Missing newtab override");
if (manifest.name !== "__MSG_appName__") throw new Error("Manifest name must use i18n message");

const locales = ["en", "it", "es", "fr", "de", "pt_BR", "nl", "sv", "pl", "ru", "uk", "tr", "ar", "hi", "zh_CN", "zh_TW", "ja", "ko", "id"];
for (const locale of locales) {
  const localeFile = path.join(root, "_locales", locale, "messages.json");
  const messages = JSON.parse(fs.readFileSync(localeFile, "utf8"));
  if (!messages.appName?.message || !messages.appDescription?.message) {
    throw new Error(`Incomplete locale: ${locale}`);
  }
}

for (const script of ["i18n.js", "app.js", "popup.js"]) {
  new vm.Script(fs.readFileSync(path.join(root, script), "utf8"), { filename: script });
}

const i18nSandbox = {
  navigator: { language: "en" },
  document: {
    documentElement: {},
    querySelectorAll() {
      return [];
    }
  }
};
i18nSandbox.globalThis = i18nSandbox;
vm.runInNewContext(`${fs.readFileSync(path.join(root, "i18n.js"), "utf8")};globalThis.I18N_TEST = I18N;`, i18nSandbox);
const { dict } = i18nSandbox.I18N_TEST;
const requiredKeys = Object.keys(dict.en).filter((key) => key !== "quotes" && key !== "appDescription");
for (const locale of Object.keys(dict)) {
  const missing = requiredKeys.filter((key) => dict[locale][key] === undefined);
  if (missing.length) {
    throw new Error(`Missing i18n keys for ${locale}: ${missing.join(", ")}`);
  }
}

console.log("Ciao Bellezza validation passed.");
