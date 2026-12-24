# Arjun Soundarajan — Portfolio (Vite + React)

Portfolio with Home, About, Projects, Experience and Contact pages (version 3, built with shadcn/ui and Tailwind, light and dark themes). Personal projects are in the Home carousel; work projects are on the Projects page. Published under /v3/.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

Output is written to `dist/`.

## Routing

This app uses **HashRouter** (`#/`, `#/about`, `#/projects`, `#/experience`, `#/contact`) with Vite `base: './'`.

That combination works when:
- opening files from a folder,
- serving from any subpath,
- hosting on GitHub Pages (user or project site).

Clean path URLs (`BrowserRouter`) need server rewrite rules and break with a relative `base`, so HashRouter was chosen.

## Layout

- `src/` — React app (pages, components, styles, data)
- `public/assets` — images (served as `assets/...`)
- `_legacy/` — previous static HTML/CSS/JS site (backup; not used by the React app)

## Notes

- Do not recompress or rename artwork PNGs under `public/assets`.
- GitHub username in project links remains `312arjun`.
