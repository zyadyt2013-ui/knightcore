<div align="center">

# KnightCore

**Play, analyze and train chess in your browser.**

### [Play now](https://zyadyt2013-ui.github.io/knightcore/)

<img src="assets/home-analysis.webp" width="23%" alt="Analysis"> <img src="assets/home-openings.webp" width="23%" alt="Opening explorer"> <img src="assets/home-random.webp" width="23%" alt="Online play"> <img src="assets/home-friend.webp" width="23%" alt="Play a friend"> 

</div>

KnightCore is a free, browser-based chess analysis and play app with built-in engine fallbacks.

## Features

- Puzzle streak: mate-in-1 puzzles with a saved best streak
- Coordinate trainer: 30 second square-finding challenge
- Online play, friends, profiles and daily puzzle
- Interactive chessboard with castling, en passant, promotion, hints, and move navigation
- Stockfish, Maia 3, and Lc0 profiles, with a built-in local engine fallback
- Live evaluations, engine lines, opening labels, move ratings, and accuracy
- FEN/PGN import and export, clocks, board themes, and bug-report tools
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
