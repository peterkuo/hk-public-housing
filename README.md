# HK PRH & HOS Eligibility (`hk-public-housing`)

**Live App**: https://peterkuo.github.io/hk-public-housing/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable eligibility checker for Hong Kong (`HK` region only). Instantly checks household monthly income and net asset limits against Hong Kong Housing Authority **Public Rental Housing (PRH / 公屋)** and **Home Ownership Scheme White Form (HOS / 居屋白表)** thresholds across 1–10+ person households.

> **Disclaimer**: For local estimation reference only — not official housing, legal, tax, or financial advice. Based on Hong Kong Housing Authority 2025–2026 official schedules (with optional FY2026/27 PRH toggle in Help `?`).

## Features

- **Dual PRH & HOS White Form Verdict**: Compare assessed monthly income and total net assets side-by-side against PRH and HOS White Form ceilings with exact remaining headroom or excess.
- **1–6+ (up to 10+) Person Households**: Quick 1–6+ selector with exact sub-selection for 6, 7, 8, 9, and 10+ person PRH schedules.
- **Statutory 5% MPF Deduction**: Automatically deducts 5% mandatory employee MPF contributions (for relevant income ≥ HK$7,100/earner, capped at HK$1,500 per working earner per month, 1–4 earners).
- **All-Elderly (60+) PRH Concession**: Doubles the PRH net asset limit when all household members are aged 60 or above, while keeping HOS White Form limits at standard levels.
- **100% Local & Offline**: All inputs stay in browser `localStorage` on your device. Zero data uploads, zero runtime CDN dependencies.
- **Languages**: Supports Traditional Chinese (`zh-TW`, matching `zh-HK` / `zh-MO` / `zh-Hant`) and English (`en`) UI per `(A)`-class region-specific rules (`HK`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/hk-public-housing/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
