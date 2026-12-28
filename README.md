# Pace Pills portfolio

Portfolio site for Pace Pills (Victor): short-form editing, scripting systems and bite-sized tech content.

Built with Next.js 16, Tailwind CSS 3 and Framer Motion. Every animation is scroll-driven; there are no video files, so the page stays light on mobile data. Motion is switched off for visitors who ask their system for reduced motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things live

| What | File |
| --- | --- |
| All text, contact links, covers list, services | `content/site.ts` |
| Logo | `public/assets/logo.png`, `public/assets/logo-mark.png` (header) |
| Favicon | `app/icon.png`, `app/apple-icon.png` |
| 9:16 cover images | `public/assets/covers/` |
| Sections | `components/` (one file per section, assembled in `app/page.tsx`) |
| Colours and type sizes | `tailwind.config.ts` |

## Before going live

- **Covers:** the five covers in `public/assets/covers/` are placeholder designs. Drop in real thumbnails (PNG, JPG or WebP all work) and update the `covers` list in `content/site.ts`.

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import this repository.
2. `vercel.json` pins the framework to Next.js. In **Settings → Build and Deployment**, make sure **Framework Preset** is **Next.js** and no Output Directory override is set, then click **Deploy**.
3. Every push to `main` redeploys.

## Design skill

The page was art-directed with the [taste-skill](https://github.com/Leonxlnx/taste-skill). The skill files are not committed (they are large); `skills-lock.json` pins the version. To install it locally:

```bash
npx skills add Leonxlnx/taste-skill@design-taste-frontend
```
