# Lije Care — Marketing Site

## One‑click Netlify flow (GitHub-connected)
1) Create a GitHub repo and push this folder.
2) In Netlify → New site from Git → select the repo.
3) Build command: `npm run build` • Publish directory: `dist`.
4) Deploy. Forms appear under Netlify → Forms.

## Local dev
```bash
npm i
npm run dev
```

## Notes
- EN/AM language toggle persists via localStorage.
- Contact form uses Netlify Forms (no backend code).
- All brand assets are in `/public/assets/`.
