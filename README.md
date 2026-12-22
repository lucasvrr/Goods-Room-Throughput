# Goods Room Throughput

Tap counter for the goods room entry. One iPad, works offline, data stays on the device.

## Publish on GitHub Pages

1. Create a repository and upload everything in this folder (`index.html`, `sw.js`, `manifest.webmanifest`, `icons/`).
2. Repository → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. The app is served at `https://<user>.github.io/<repo>/`.

All paths are relative, so it works from a sub-folder.

## Set up the iPad

1. Open the URL in **Safari** with internet.
2. Share → **Add to Home Screen**, then always open it from the icon (not from Safari).
3. Close and reopen it once, so offline mode is active.
4. iPad Settings → Display & Brightness → **Auto-Lock → Never**; keep it on the charger.
5. iPad Settings → Accessibility → **Guided Access** on; start it inside the app to lock the iPad to it.
6. Reports → Settings: **change the PIN** (default `1234`).
7. Reports → **Device check**: everything should show a green tick.

## Before going live

- In `index.html` set `const DEMO = false;` (this also hides the red "Demo" badge).
- Data is stored under keys starting `goodsroom.demo.`; change `KEY`, `UKEY` and `SKEY` (drop `demo`) so live data never mixes with demo data.
- Official logo: add the file `gca-logo.png` next to `index.html`; it replaces the "GCA" letters on the start screen.

## Updating

Push a new `index.html`. The iPad picks it up after the app is opened twice with internet.
If you change `sw.js` or add files, bump `CACHE` in `sw.js` (`goodsroom-v2`, …).
