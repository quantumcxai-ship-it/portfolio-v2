# QuantumCX portfolio, version 2

Ten live website designs, shown on a laptop you scroll into: Redoq, GTech Web Solutions, Vantablack Studios, Nocturne, QuantumCX, PSEO Engine, HorizonX, Orsevelle, Maison Varelle and Aurelith.

Live: https://showcase.quantumcx.net/

Plain HTML, CSS and JavaScript with no build step. Every push to `main` updates the site. To change a project, edit the `SITES` list in `js/main.js` and its recording in `video/`. `premium: true` puts the gold seal on the card; `night: true` adds a light and dark switch, with the night recording in `video/<id>-night.mp4` (same length and camera path as the day one).

Design based on "Haldoren" from MotionSites.

The man on the opening screen is 49 see-through frames in `img/turn/` (split from a video with FFmpeg), moved by scrolling: `00` looks up to the right, `48` looks at the laptop, and scrolling further opens the laptop view. `img/character.webp` is the first frame in full.
