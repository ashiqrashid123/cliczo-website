# Cliczo website
Static HTML/CSS, hosted on GitHub Pages at cliczo.xyz. No npm dependencies, analytics or remote fonts. CNAME is preserved.

## Preview
Run `python3 -m http.server 8094` from this directory.

## Before publication
The owner requested email-only contact details. Operator identity/contact requirements may remain unresolved under applicable law. Confirm Firebase regions/transfer safeguards, retention schedule and any representative requirements. Current privacy wording candidly identifies these unresolved items; it is not a certification of GDPR compliance. Check actual account deletion behavior against the notice.

## Store links
Both are public (checked 24 December 2026, version 1.5.0 on each): https://apps.apple.com/app/id6817493922 and https://play.google.com/store/apps/details?id=com.cliczo.app. Keep /download/ and /invite/: the app shares these routes. Existing Android testers can still open the installed app from invitation links.

## Branding
assets/logo.png is transparent. Store/icon files have platform-specific exports. The homepage Bingo board is explicitly an illustration, not live player activity.

## Game guides
/bingo/, /dots-and-boxes/, /sudoku/ and /thief-and-police/ explain the game rules in the public store release (1.5.0). Do not describe rules from unreleased builds. They are explicitly illustrative, not exact screenshots or interactive games. Keep guide timers, lobby sizes, grid sizes and scoring aligned with shared game rules. Website SVGs add no app binary size.

## Smart download routing
Share https://cliczo.xyz/download (GitHub Pages resolves /download/). iPhone/iPad/iPod and iPad desktop mode automatically open the App Store. Desktop, unknown devices, preview bots and ?manual=1 keep the store-choice page. Android phones automatically open Google Play (androidAvailable in download/redirect.js). No tracking or device data is stored or sent by this routing script.

## Search (SEO)
Each page targets one topic: home = games to play with friends, /bingo/ = 1–25 Bingo, /dots-and-boxes/ = rules and strategy, /sudoku/ = beginner rules, /thief-and-police/ = Raja Mantri Chor Sipahi. Keep one H1, a unique title and description, a canonical URL and an assets/og/ share image (1200×630) on each. When a page's content really changes, update its lastmod in sitemap.xml. /invite/ is noindex; do not block it in robots.txt. Bump the styles.css?v= value when the stylesheet changes.
