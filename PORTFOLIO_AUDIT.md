# Portfolio audit

Audited 30 Nov 2026, before the redesign. Sources: this repository, the live site
(https://faizan-one-eta.vercel.app/), and each project URL opened in headless Chrome
(screenshots, page titles, headings, forms and script paths).

## Existing project

| Item | Finding |
| --- | --- |
| Framework | Next.js 16.4 (App Router, Turbopack), React 19.3, TypeScript 7 |
| Routes | `/` only (single page, anchor navigation) |
| Styling | One hand-written `app/globals.css`, no Tailwind |
| Motion | GSAP + ScrollTrigger, Lenis smooth scroll, custom cursor, magnetic buttons, terminal-style loader |
| 3D | Raw Three.js particle network in the hero |
| Content | All copy in `lib/site.ts` |
| Assets | None. No images, no favicon, no social preview image |
| Deployment | Vercel (live URL above). No `vercel.json`; deploys with defaults |
| Git | `github.com/Rao-Faizan/my-potfolio`, one commit on `main` |

## Content problems found

1. **Contact details are placeholders on the live site.** Email is `you@example.com`, GitHub is
   `github.com/your-username`, LinkedIn is `linkedin.com/in/your-profile`. The only verified
   profile is GitHub `Rao-Faizan` (from the repository remote).
2. **`all.iak.ngo` is no longer a portals hub.** It now serves "Al-Khair Lingo Lab", an English
   learning app for children (games, adventure map, plant-based progression, login and sign-up).
   The old site called it a portals hub.
3. **LMS and AMS moved domains.** `lms.iak.ngo` redirects to `lms.khairflow.com`,
   `ams.iak.ngo` to `ams.khairflow.com`. Both are sign-in screens only. The LMS footer reads
   "Developed by Khairflow"; the AMS footer reads "Developed by AIT", powered by Foxit, v3.3.6.
4. **AMS naming is inconsistent.** Logo: "Newton — Academic Management System". Page meta:
   "Advanced Management System". The old site and the brief call it an attendance system.
5. **The builder link shows a demo, not the builder.** `builder-site-one.vercel.app` is a
   luxury real-estate site for a fictional "Aurelia Developments" with placeholder phone and email.
6. **Unverifiable stats.** "7 live systems", "24/7 monitoring for every server" and the old
   "12/12 servers up" tiles could not be verified. The dashboard was labelled as simulated, but
   the hero chip "All 7 systems live" was not.
7. No job title dates, no employment dates, no LinkedIn anywhere.

## Verified project facts

All seven are Next.js apps (`/_next/static` scripts on every page).

| Project | Live URL (final) | What the page verifiably shows |
| --- | --- | --- |
| AIT website | ait.iak.ngo | Courses by branch, admissions process, "How to give test" guide, certificate verification, affiliations, contact, chat widget |
| AIT LMS | lms.khairflow.com/login | Sign-in with email, student ID or CNIC; student and staff access; progress tracking (grades, attendance, completion) described on the sign-in carousel |
| Newton AMS | ams.khairflow.com/login | Management-only sign-in, password reset, analytics described on the sign-in carousel |
| Al-Khair Lingo Lab | all.iak.ngo | English learning for children: games, adventure map, plant progression, accounts |
| Habbah Educational Trust | habbah.vercel.app | English/Urdu switch, three programme pathways, stories, partners, team, apply CTA, contact |
| Site builder demo | builder-site-one.vercel.app | Project listings, amenities tabs, gallery, testimonials, enquiry form with project dropdown, newsletter |
| InterNative Tech | internativetech.com | Services, training and certifications, work, contact, newsletter with reCAPTCHA, light/dark theme |

## Needs confirmation from Faizan

- Email and LinkedIn to publish.
- Exact role on each project (the redesign uses conservative wording; see `lib/content.ts`).
- Whether `all.iak.ngo` should be presented as Lingo Lab, or whether a portals hub lives elsewhere.
- Preferred name for AMS (attendance vs academic management).
- Job title at AIT. The old site said "full-stack developer at Al-Khair"; no dates are published.

## Technical issues in the old build

- Loader blocked content for ~2.2 s on every visit; bad for LCP.
- Lenis smooth scroll and the custom cursor overrode native behaviour.
- Purple-to-cyan gradients everywhere: the "AI aesthetic" the brief asks to avoid.
- No social preview image, no favicon, no per-project pages.
