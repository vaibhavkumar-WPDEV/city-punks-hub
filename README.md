# City Punks Hub

A hi-fi cyberpunk game-launcher hub built with React (Babel-in-browser) + Three.js for the 3D hero viewer.

## Run locally

This is a static site. Serve the folder with any static server:

```bash
# python
python3 -m http.server 8080

# or node
npx serve .
```

Open http://localhost:8080/City%20Punks%20Hub.html

## Deploy to GitHub Pages

```bash
git init
git remote add origin https://github.com/vaibhavkumar-WPDEV/city-punks-hub.git
git add .
git commit -m "Initial: City Punks Hub"
git branch -M main
git push -u origin main
```

Then in the repo:
- **Settings → Pages → Source: `main` / root → Save**
- Live at: `https://vaibhavkumar-wpdev.github.io/city-punks-hub/`

To make the hub the landing page, rename `City Punks Hub.html` → `index.html` (or add a redirecting `index.html`).

## Files

- `City Punks Hub.html` — main hi-fi hub (entry point)
- `hub-app.jsx` — React app (top nav, rails, hero stage, overlays, tweaks)
- `tweaks-panel.jsx` — Tweaks panel shell
- `City Punks Wireframes v1 (locked).html` — locked v1 sketch wireframe
- `uploads/pixellabs-voodoo-doll-3767.glb` — 3D hero model
- `uploads/hero.png` — 2D hero fallback

## Tech

- React 18.3 (UMD) + Babel standalone for in-browser JSX
- Three.js 0.160 via importmap (GLTFLoader, OrbitControls, RoomEnvironment)
- No build step — opens directly in any modern browser
