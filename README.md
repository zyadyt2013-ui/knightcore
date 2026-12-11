# KnightCore

KnightCore is a free, browser-based chess app for pass-and-play games or playing against a lightweight local bot.

## Features

- Interactive 8 x 8 chess board
- Pass-and-play and local bot modes
- Legal move filtering and check/checkmate/stalemate detection
- Move history, FEN display, board flipping, and undo
- Bug-report email and clipboard tools
- Responsive desktop and mobile layout

## Use

Open `index.html` in a browser, or serve the repository with any static web server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

The site is deployed from the repository root without a build step. After enabling
GitHub Pages, pushes to `main` deploy automatically:

1. In the repository, open **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Wait for the **Deploy to GitHub Pages** workflow to finish.

The published site will be available at
<https://zyadyt2013-ui.github.io/knightcore/>.

## Repository

- `index.html` - Complete KnightCore app
- `favicon.svg` - Browser tab icon
- `robots.txt` - Search crawler permissions

## Credits

Made by [obsidryn9 on TikTok](https://www.tiktok.com/@obsidryn9).
