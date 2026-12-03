# Implementation plan

1. **Audit** — repository, live site and every project URL. Output: `PORTFOLIO_AUDIT.md`.
2. **Design** — tokens, type, layout, motion rules. Output: `DESIGN_SYSTEM.md`.
3. **Foundation**
   - Replace GSAP and Lenis with Motion; add Tailwind v4 and Lucide.
   - Fonts via `next/font` (Archivo with width axis, Source Serif 4, IBM Plex Mono).
   - All content in `lib/content.ts`, typed; nothing hard-coded in components.
4. **Home page sections**: header with mobile menu → hero with 3D stack → about and lifecycle →
   selected work (seven spreads) → currently building with simulated monitor → expertise →
   approach → experience → contact with inquiry form → footer.
5. **Case-study pages**: `/work/[slug]`, statically generated, with per-page metadata.
6. **SEO**: metadata, Open Graph image generated with `next/og`, icon, sitemap, robots.
7. **QA**: production build; screenshots at 375, 390, 768, 1024, 1440 and 1920 px; keyboard
   pass; reduced-motion pass; link check on every external URL.
8. **Hand-off**: progress log, list of things Faizan has to confirm. No deploy without approval.
