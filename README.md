# Surprise for Lokhavarshni 🎂

An interactive birthday surprise web app — PIN lock, verification screen, bond meter, secret gifts, and memory balloons.

## Run locally

**Prerequisites:** Node.js 18.18+ (20.x recommended, see `.nvmrc`)

```bash
npm install
npm run dev
```

## Build for production

```bash
npm install
npm run build
```

This outputs a static site to `dist/`. It is a plain client-side React app — no server or API key is required to run it.

## Deploying

This is a static Vite + React site. Any static host works:

- **Vercel**: `vercel.json` is included (build command `npm run build`, output `dist`, SPA rewrites configured). Just import the repo — no extra settings needed.
- **Netlify**: `netlify.toml` is included (build command `npm run build`, publish `dist`, SPA redirect). `public/_redirects` provides the same redirect as a fallback.
- **Any other static host** (Cloudflare Pages, GitHub Pages, Render static site, etc.): build command `npm run build`, publish directory `dist`.

Make sure the Node version your host uses is **18.18 or newer** (set via `.nvmrc` or an "environment variables / Node version" setting in the dashboard).
