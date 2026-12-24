# Deploy to GitHub Pages

Target: repo `TojiHyeper/abdelrahman-portfolio` (public), branch `main`, site served from `/docs`.

## What is here
- `src/` React + TypeScript source. `npm install`, `npm run build` regenerates `dist/`.
- `docs/` the built site (this is what Pages serves). `.nojekyll` included.
- `dist/` is gitignored.

## Steps
1. Create the repo under TojiHyeper, public, no README.
2. Push this folder as `main` (the repo here already has one commit, so `git remote add origin ... && git push -u origin main`).
3. Repo Settings -> Pages -> Source: "Deploy from a branch" -> Branch: `main`, folder `/docs` -> Save.
4. Wait for the Pages build, then open https://tojihyeper.github.io/abdelrahman-portfolio/

## Verify after it is live
- Loads with the dark ground, his name at display size, gold CTA.
- The five clips autoplay muted in view and pause when out of view; thumbnails switch clip and caption.
- 13 images load; no horizontal overflow at 320, 390 and 1265 px.
- Links: two portfolio pages open in a new tab, mailto:mbody2003.bm@gmail.com, https://wa.me/201201763433.
- Motion: reveals on scroll, cursor light on desktop, marquee band, magnetic CTA.

## If a token is available instead of a browser session
    curl -X POST https://api.github.com/repos/TojiHyeper/abdelrahman-portfolio/pages \
      -H "Authorization: token $TOKEN" -H "Accept: application/vnd.github+json" \
      -d '{"source":{"branch":"main","path":"/docs"}}'

## Known gaps
- The standalone shell approximates the Files viewer's chrome: `--file-pad-x: clamp(22px, 8vw, 112px)`, Aime for display, Melange Grotesk for body, and a local `.site-closing` style. These were not yet compared side by side with the live Files page. If spacing or the closing line differs, adjust those four values in `src/style.css`.
- Fonts were downloaded from the Files CDN (`src/fonts/`).
