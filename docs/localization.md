# Localization

Ciao Bellezza supports these UI languages:

- English
- Italian
- Spanish
- French
- German
- Portuguese
- Dutch
- Swedish
- Polish
- Russian
- Ukrainian
- Turkish
- Arabic
- Hindi
- Simplified Chinese
- Traditional Chinese
- Japanese
- Korean
- Indonesian

Chrome manifest localization lives in `_locales/*/messages.json`.

In-app localization lives in `i18n.js`. The app:

- uses the browser language by default;
- allows manual language selection from Settings > Appearance;
- persists the selected language in `chrome.storage.local`;
- falls back to English if a browser locale is unsupported;
- switches `dir="rtl"` for Arabic.

Before publishing a paid or freemium launch, run a native-speaker review for store copy and Pro conversion text. The current translations are product-ready for UI structure and market testing, but store marketing text should always be reviewed per market.
