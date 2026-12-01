# Implementation progress

Last updated 1 Dec 2026. Branch `redesign`. Not deployed.

## Phases

| Phase | Status |
| --- | --- |
| 1. Audit | Done. See `PORTFOLIO_AUDIT.md` |
| 2. Design | Done. See `DESIGN_SYSTEM.md` |
| 3. Build | Done |
| 4. Polish | Done for everything below; open items at the end |
| 5. QA | Done. Production build passes; checks listed below |

## What was built

- **Home page** (`app/page.tsx`): hero with the interactive 3D systems stack, about and lifecycle,
  selected work (seven editorial spreads with a desktop/phone screenshot toggle), currently building
  with a clearly labelled simulated monitor, technical expertise, approach (scroll-linked conduit),
  experience, contact.
- **Seven case-study pages** at `/work/[slug]`, statically generated, each with its own metadata.
- **Real screenshots** of every project (desktop 1440×900 and phone 390×844) in `public/work/`,
  served through `next/image`.
- **SEO**: title template, description, canonical URLs, Open Graph and Twitter cards, generated
  social image (`/opengraph-image`), SVG icon, `sitemap.xml`, `robots.txt`, JSON-LD `Person`.
- **Contact**: links render only when set in `lib/content.ts`. The inquiry form appears once an
  email is set; with no backend it opens the visitor's mail app with the message filled in, and
  says so on the button.

## Technical changes

- Removed GSAP, Lenis, the custom cursor and the 2-second loader.
- Added Tailwind CSS v4 (tokens in `app/globals.css`), Motion, Lucide.
- Kept Three.js, now loaded on demand for the hero only; an SVG drawing shows until it is ready
  and stays if WebGL is unavailable.
- Hero headline and page transitions are pure CSS, so text paints before JavaScript runs.
- All copy and project facts in one typed file, `lib/content.ts`.

## QA results (1 Dec 2026, production build)

- Widths 375, 390, 768, 1024, 1440, 1920: no horizontal overflow, no console errors.
- Reduced motion: hero model renders one still frame, packets and monitor stop, reveals do not move.
- Keyboard: skip link first; every link and button shows a 2 px focus outline; mobile menu traps
  focus, closes on Escape and returns focus to the menu button.
- Links: all seven project URLs and the GitHub profile return 200 (LMS and AMS redirect to
  `khairflow.com`).
- Routes: `/`, seven `/work/*` pages, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg`,
  and a styled 404.

## Waiting on Faizan

1. Email address and LinkedIn URL for `lib/content.ts` (`contact.email`, `contact.linkedin`).
   The inquiry form stays hidden until the email is set.
2. Confirm the role wording on each project (marked `CONFIRM` in `lib/content.ts`).
3. Confirm `all.iak.ngo` should be presented as Al-Khair Lingo Lab.
4. Confirm the AMS name and whether attendance is part of it.
5. Confirm the job title at AIT.
6. Approval to deploy. Pushing `redesign` to `main` may trigger a Vercel production deploy.
