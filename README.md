# drshraddhasuratkar.com

Premium academic profile for **Dr. Shraddha S. Suratkar** — Assistant Professor, Computer Engineering & IT, VJTI Mumbai.
Built with [Astro](https://astro.build) (static output). Designed & developed by Saurabh Suratkar.

## Run locally (VS Code)

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build → dist/
npm run preview    # preview the build
```

## Where to edit

| What | File |
|---|---|
| Name, roles, email, address, stats, courses, committees, honours, gallery captions, developer credit | `src/data/site.ts` |
| Publications (add a new paper here — list sorts itself by date) | `src/data/publications.ts` |
| Colours, fonts, spacing | `src/styles/global.css` (`:root` variables) |
| Section layout | `src/components/*.astro` |
| Loader, animations, search palette, filters | `src/scripts/main.ts` |
| CV PDF | `public/docs/Dr-Shraddha-Suratkar-CV.pdf` (replace with the same file name) |
| Photos | `public/images/` and `public/images/gallery/` |

To add a gallery photo: drop a `.webp`/`.jpg` into `public/images/gallery/` and add an entry (with its width/height) to `gallery` in `site.ts`.

## Deploy (GitHub → Cloudflare Pages)

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/saurabhSS1/drshraddhasuratkar.git
git push -u origin main
```

Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo:

- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION` = `22`

Then **Custom domains → Set up a custom domain → `drshraddhasuratkar.com`** (and add `www` with a redirect to the apex).
Every `git push` to `main` redeploys automatically.

## Features

- "Secure handshake" loader that decrypts her name (once per session; shorter on repeat visits; skipped with reduced motion)
- Hero with live neural-network canvas, typewriter research topics, and a deepfake-detection scan over the portrait
- "Who's visiting?" lens — tailored shortcuts for students, academics and interview panels
- Publications: type / research-thread filters, live search with highlighting, one-click citation copy
- ⌘K / Ctrl+K (or `/`) command palette to jump to any section, paper or researcher profile
- Gallery lightbox (keyboard + swipe), animated counters, scroll progress, back-to-top ring
- Email composer contact form (opens the visitor's mail app — no backend needed)
- SEO: Open Graph image, JSON-LD `Person` schema, sitemap, robots, security headers (`public/_headers`)
