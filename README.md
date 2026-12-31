<div align="center">

# KnightCore

**Play, analyze and train chess in your browser.**

### [Play now](https://zyadyt2013-ui.github.io/knightcore/)

<img src="assets/home-analysis.webp" width="23%" alt="Analysis"> <img src="assets/home-openings.webp" width="23%" alt="Opening explorer"> <img src="assets/home-random.webp" width="23%" alt="Online play"> <img src="assets/home-friend.webp" width="23%" alt="Play a friend">

</div>

KnightCore is a free, browser-based chess analysis and play app with built-in engine fallbacks.

## Features

- Daily mate-in-one puzzles with legal move markers, saved streaks, and board coordinates
- Coordinate trainer: 30 second square-finding challenge
- Online play, friends, profiles, and matchmaking
- King of the Hill and Three-check local variants, with win rules compiled from Rust to WebAssembly
- Quick board, piece, color theme, clock, engine, and bot-strength customization
- Player profiles, achievements, leaderboard, and game history
- Interactive chessboard with castling, en passant, promotion, hints, and move navigation
- Stockfish 19 Lite and the Maia 3 ONNX model, with a built-in local engine fallback
- Live matchmaking and friend invite games, with a Maia 3 or Stockfish bot when no opponent joins
- Multiple clock presets and increment choices, with synchronized clocks in online games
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

The site is deployed from the repository root. The Pages workflow builds the
Rust variant rules to WebAssembly, adds the Stockfish browser build, and
downloads the Maia 3 ONNX weights from a pinned Hugging Face revision. After
enabling GitHub Pages, pushes to `main` deploy automatically:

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
