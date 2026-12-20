HOLLOW PINES — Progressive Web App (PWA) Bundle
===============================================

This is an installable web app (PWA), not a native .apk or .ipa binary.
Once hosted over HTTPS (or opened via localhost), it installs to your home
screen/desktop and works offline.

Contents:
- index.html     Complete self-contained game (360° scenes, Tool Bag, RPG interviews)
- manifest.json  App name, standalone landscape layout, dark theme, icons
- sw.js          Offline-first service worker cache
- icon-192.png   192x192 app icon
- icon-512.png   512x512 app icon

Option A: Host free online (recommended for phones)
1. Unzip HOLLOW_PINES_PWA.zip into a folder.
2. Drag and drop that folder onto Netlify Drop (https://app.netlify.com/drop)
   or push the files to a GitHub Pages repository.
3. Open the generated https:// link on your device.

Option B: Run locally on a computer
1. Unzip HOLLOW_PINES_PWA.zip and open a terminal inside the folder.
2. Run: python3 -m http.server 8000
3. Open http://localhost:8000 in Chrome or Edge.

How to install it as an app:
- Android (Chrome): Tap menu (⋮) -> "Install app" or "Add to Home screen".
- iOS / iPadOS (Safari): Tap Share -> "Add to Home Screen".
- Desktop (Chrome / Edge): Click the install icon in the address bar -> "Install".

Tip: Rotate your phone/tablet to landscape for the best 360° panoramic view.
