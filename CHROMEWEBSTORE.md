# Chrome Web Store Listing — Ciao Bellezza

> Last Updated: 2026-06-19

## Store Listing

**Extension Name** [REQUIRED]
Ciao Bellezza

**Short Description** [REQUIRED]
A positive, minimalist and productive new tab with backgrounds, search, weather, notes, Pomodoro and quick links.

**Detailed Description** [REQUIRED]
Transform your new tab page into a minimalist, warm, and highly functional dashboard designed to bring positivity and focus to your daily browsing. 

Key Features:
- Beautiful dynamic wallpapers with subtle grain textures and customization options.
- Analog or digital clock with customizable clean fonts and light/dark theme options.
- Positive daily quotes and customizable greeting.
- Quick search with support for Google, DuckDuckGo, Brave, Ecosia, or any custom engine.
- Interactive quick links with bookmark and top site import functionality.
- Fully-featured Markdown notes with interactive checklists and auto-save.
- Elegant Pomodoro timer with ambient sounds and focus metrics.
- Local real-time weather forecasts powered by Open-Meteo.
- Secure, portable premium licenses integrated seamlessly with Stripe Checkout.

How to use it:
1. Install Ciao Bellezza and open a new tab.
2. Click the gear icon (⚙) in the top-right corner to customize your name, theme, clock type, and widgets.
3. Manage your daily tasks right from the new tab page with notes and the Pomodoro timer.
4. Upgrade to Pro directly from the Pro settings tab to unlock unlimited quick links, groups, custom backgrounds, ambient soundscapes, and advanced CSS styling.

Privacy & Security:
All your settings, notes, and links are stored locally on your device using browser storage. Ciao Bellezza does not track your browsing history, host third-party advertisements, or transmit your personal data to external servers.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Transforms the new tab page into a positive, minimalist dashboard featuring widgets for search, weather, notes, a Pomodoro timer, and quick links.

**Primary Language** [REQUIRED]
English

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `assets/icons/icon-128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 or 640×400 | ⬜ Not created | |
| Screenshot 2 [RECOMMENDED] | 1280×800 or 640×400 | ⬜ Not created | |
| Screenshot 3 [RECOMMENDED] | 1280×800 or 640×400 | ⬜ Not created | |
| Screenshot 4 | 1280×800 or 640×400 | ⬜ Not created | |
| Screenshot 5 | 1280×800 or 640×400 | ⬜ Not created | |
| Small Promo Tile [RECOMMENDED] | 440×280 | ⬜ Not created | |
| Marquee Promo Tile | 1400×560 | ⬜ Not created | |

### Screenshot Notes
- **Screenshot 1**: Extension main dashboard with a custom dynamic background, the clock, greeting, search bar, and notes.
- **Screenshot 2**: Settings drawer open on the Appearance panel showing naming, clock choices, dim/blur range inputs, and custom CSS features.
- **Screenshot 3**: Focus mode active with the Pomodoro timer running, ambient sound selector, and notes showing a checked list.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `bookmarks` | permissions | Used to allow the user to import their existing browser bookmarks directly into the quick links section of the new tab page. |
| `storage` | permissions | Used to persist settings, bookmarks, notes, local weather cache, and subscription/license entitlement state locally on the user's device. |
| `topSites` | permissions | Used to pre-populate the quick links panel with the user's most frequently visited websites on first launch. |
| `tabs` | permissions | Required for the "Tab Stash" feature, allowing Pro users to save their currently open session tabs into a new quick links group. |
| `https://api.open-meteo.com/*` | host_permissions | Used to fetch weather conditions for the user's chosen city. |
| `https://geocoding-api.open-meteo.com/*` | host_permissions | Used to lookup geographic coordinates for weather data based on the city name entered by the user. |
| `https://firestore.googleapis.com/*` | host_permissions | Used to read the user's Pro license/entitlement status from Cloud Firestore (read-only) after a Stripe purchase. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** Yes (only for the optional Pro purchase flow)

Declare the following categories in the Chrome Web Store privacy form:

| Category | Collected? | When / Why |
|----------|-----------|------------|
| Personally identifiable information (email) | Yes | Only if the user starts a Pro checkout. The email is sent to Stripe for billing and stored alongside the license entitlement. |
| Authentication / license info | Yes | A generated license key and a random install ID are used to verify Pro entitlement via Cloud Firestore (read-only from the client). |
| Web history / browsing activity | No | Never collected or transmitted. |
| Personal communications, location, health, financial (card) data | No | Card data is handled entirely by Stripe; the extension never sees it. |

*Note: All bookmarks, notes, links and preferences are stored locally using `chrome.storage.local`. The only off-device transmissions are: (1) weather/geocoding requests to Open-Meteo when the weather widget is enabled, (2) search queries to the chosen engine when the user searches, and (3) email + install ID + license key for the optional Pro entitlement check.*

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED — the extension collects an email for the Pro flow]
https://ciao-bellezza-3829.web.app/  (Firebase Hosting, already live — host the privacy policy here; point the custom domain https://ciaobellezza.app to the same site once configured)

## Distribution

**Visibility**: Public
**Regions**: All regions
**Pricing**: Free (Freemium via external Stripe Checkout)

## Developer Info

**Publisher Name** [REQUIRED]
The Thinking Clouds srl

**Contact Email** [REQUIRED]
info@thinkingclouds.it

**Support URL / Email** [RECOMMENDED]
support@thinkingclouds.it

**Homepage URL** [RECOMMENDED]
https://ciaobellezza.app

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 0.1.0 | 2026-06-19 | Initial release with freemium Stripe model, Pomodoro timer, weather, notes, and translations. | Draft |

## Review Notes

### Known Issues / Limitations
- License validation requires internet connectivity; offline validation falls back to cached license status.
