# Vikram Nairy — Portfolio

Personal portfolio of **Vikram Nairy**, Software Engineer focused on backend development, Python, SQL and database systems (Full Stack Engineer at Shramic Networks Private Limited).

It is a single-page site with a warm editorial design. Sections: hero with portrait, about, an animated "how I build" request-lifecycle and ML-workflow diagram, experience timeline, skills, project showcase, education and certifications, and contact. A printable resume is generated from the same data.

## Tech stack

- React 19 + TypeScript
- Vite 8
- Framer Motion (loaded through `LazyMotion` to keep the bundle small)
- lucide-react icons
- oxlint for linting
- Fonts: Playfair Display, Manrope and JetBrains Mono (Google Fonts)

## Project structure

```
public/
  images/              optimised WebP/JPEG images (portrait + licensed photos)
  favicon.svg, apple-touch-icon.png, og-image.png
scripts/               HTML sources used to render og-image.png and apple-touch-icon.png
src/
  data/portfolioData.ts   all content: profile, experience, projects, skills, education, image credits
  components/             one component + CSS file per section
  components/ui/          Reveal, ImageReveal, ResponsiveImage, SectionHeader
  hooks/                  active section, smooth anchors, clipboard
  index.css               design tokens and shared styles
vite.config.ts         build config + SEO plugin (canonical URL, sitemap.xml, robots.txt)
vercel.json            Vercel build settings and headers
```

To change any text, edit `src/data/portfolioData.ts`.

## Local development

Requires Node.js 20.19+ or 22.12+ (Vite 8).

```bash
npm install
npm run dev        # http://localhost:5173
```

## Checks and production build

```bash
npx tsc -b         # type-check
npm run lint       # oxlint
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
```

## Resume

The **Download Resume** buttons open a resume generated from `portfolioData.ts`. Its **Save as PDF** button opens the browser's print dialog with a print stylesheet that shows only the resume.

To serve your own PDF instead, put it in `public/` (for example `public/Vikram_Nairy_Resume.pdf`) and set:

```ts
resumeUrl: '/Vikram_Nairy_Resume.pdf',
```

in `PERSONAL_INFO` inside `src/data/portfolioData.ts`. The buttons will then download that file directly.

## Contact form

The form validates its input, then:

- **Default (no backend):** opens the visitor's email app with the message pre-filled for `vikramnairy17@gmail.com`. The page says plainly that nothing is sent until the visitor presses send.
- **Optional:** set `VITE_CONTACT_ENDPOINT` to a JSON form endpoint (for example Formspree). The form then POSTs the message and shows "sent" only when the endpoint returns a success status.

## Environment variables

Both are optional. Copy `.env.example` to `.env.local` for local use.

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Public URL for canonical, Open Graph, sitemap and robots. On Vercel it falls back to `VERCEL_PROJECT_PRODUCTION_URL` automatically. Set it if you use a custom domain. |
| `VITE_CONTACT_ENDPOINT` | Optional form endpoint. Without it, the form uses the email-app fallback. |

`VITE_*` values end up in the public JavaScript bundle. Do not put secrets in them.

## Publish to GitHub

```bash
git init
git add .
git commit -m "Portfolio redesign"
git branch -M main
git remote add origin https://github.com/vikramnairy/portfolio.git   # create the empty repo on GitHub first
git push -u origin main
```

`.gitignore` excludes `node_modules`, `dist`, `.env*` files (except `.env.example`) and `assets-src/` (the full-resolution source photo).

## Deploy to Vercel

1. Sign in at https://vercel.com with GitHub and choose **Add New → Project**.
2. Import the `portfolio` repository.
3. Confirm the settings (also set in `vercel.json`):
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Optional: under **Environment Variables**, add `VITE_SITE_URL` (for a custom domain) and/or `VITE_CONTACT_ENDPOINT`.
5. Click **Deploy**. Every push to `main` triggers a new deployment.

The site is a single page with hash links, so it needs no SPA rewrite rules. `vercel.json` adds long-term caching for hashed files in `/assets` and basic security headers.

After the first deploy, open `https://<your-project>.vercel.app/sitemap.xml` and check that the URLs use the production domain. You can test link previews with https://www.opengraph.xyz.

## Regenerating images

The optimised images in `public/images` were produced with [sharp](https://sharp.pixelplumbing.com/). The portrait was only resized, never cropped or retouched; the warm tone on the page is a CSS `mix-blend-mode: multiply` over an ivory backdrop.

`og-image.png` and `apple-touch-icon.png` are screenshots of `scripts/og-image.html` and `scripts/touch-icon.html`:

```bash
chrome --headless=new --hide-scrollbars --window-size=1200,630 --virtual-time-budget=6000 \
  --screenshot=public/og-image.png scripts/og-image.html
```

## Image credits

All photographs except the portrait come from Wikimedia Commons under the licences below. The credits are also listed in the site footer.

| Image | Author | Licence |
| --- | --- | --- |
| [Chikmagalur coffee estate](https://commons.wikimedia.org/wiki/File:Chikmagalur_Coffee_Estate_(8322311510).jpg) | Ashwin Kumar | CC BY-SA 2.0 |
| [CSS code on a screen](https://commons.wikimedia.org/wiki/File:CSS_code_on_a_screen_(Unsplash).jpg) | Sai Kiran Anagani | CC0 |
| [Datacenter server racks](https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_(22370909788).jpg) | Carl Lender | CC BY 2.0 |
| [South Indian thali on a banana leaf](https://commons.wikimedia.org/wiki/File:A_Thali,_famous_South_Indian_meal_served_on_a_banana_leaf.jpg) | Melanie M | CC BY 2.0 |
| [Cat and dog](https://commons.wikimedia.org/wiki/File:Cute_cat_and_dog_1.jpg) | S. J. Pyrotechnic | CC BY-SA 2.0 |

The CC BY-SA images were resized and re-encoded as WebP; those derivatives are shared under the same licence.
