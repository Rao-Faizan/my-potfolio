# Design system

Direction: **premium editorial × interactive technology × minimalist engineering.**

The idea the whole site hangs on is the **stack**: interface, API, data, infrastructure, drawn as
layers that packets travel through. It appears once as the hero's 3D model, again as the
lifecycle strip in About, and again as the conduit in Approach. Everything else stays quiet.

## Colour

Defined as Tailwind v4 theme tokens in `app/globals.css`.

| Token | Hex | Use |
| --- | --- | --- |
| `ink` | `#0D1626` | Dark bands: hero, Currently building, Contact |
| `ink-2` | `#152238` | Raised surfaces on ink |
| `paper` | `#F1EFEA` | Main content background |
| `paper-2` | `#E7E3DA` | Alternate paper band, image mats |
| `charcoal` | `#1C2027` | Body text on paper |
| `slate` | `#5A5F69` | Secondary text on paper (≈5.9:1 on paper) |
| `mist` | `#9AA3B2` | Secondary text on ink (≈7:1 on ink) |
| `rule` | `#D3CEC3` | Hairlines on paper |
| `signal` | `#2D8A62` / `#6FD3A4` on ink | **Live / up** status only |
| `amber` | `#A86A12` / `#F0B44A` on ink | **In progress / simulated** status only |

No gradients for decoration. Colour carries meaning (status) or nothing.

## Type

| Role | Face | Notes |
| --- | --- | --- |
| Display | Archivo, variable width 62–125 | Hero headline at width 68, weight 800, uppercase. Section headings at width 82, weight 700, sentence case |
| Body | Source Serif 4 | 18–19 px, line-height 1.6, measure ≤ 64ch |
| UI | Archivo, width 100 | Nav, buttons, labels, tags |
| Data | IBM Plex Mono | Only inside the simulated dashboard and code-like values |

Scale (rem): 0.8125 · 0.9375 · 1.125 · 1.375 · 2 · 3 · 4.5 · clamp to 9.5 for the hero.

## Layout

- 12-column grid, `max-w-[1440px]`, side gutter `clamp(1rem, 4vw, 3.5rem)`.
- Content is left-aligned. Nothing centred except the small 404 page.
- Sections separated by full-bleed colour bands and one hairline, never boxes.
- Projects are editorial spreads (image 7 columns, text 5), alternating sides. No card grid.
- Radius: 2 px on frames and inputs, full pill only on primary buttons.

## Motion

- One orchestrated moment: the hero headline lines rise in on load (≈0.9 s total), the stack
  model assembles layer by layer.
- Packets in the stack move continuously but slowly; they pause off-screen.
- Sections fade up once (12 px, 0.5 s). No parallax, no scroll hijacking, no custom cursor.
- Approach: a packet moves along the conduit tied to scroll position.
- `prefers-reduced-motion`: every animation stops; the 3D model renders one still frame.

## Components

All in `components/`: `SiteHeader` (colour follows the section underneath via `data-theme`),
`Hero`, `StackModel`, `About` (includes the lifecycle strip), `Work` (project spreads),
`DeviceFrame` (desktop/phone toggle), `Building`, `SimulatedMonitor`, `Expertise`, `Approach`,
`Experience`, `Contact`, `InquiryForm`, `SectionHead`, `ui` (`Reveal`, `LocalTime`),
`SiteFooter`. Case studies: `app/work/[slug]/page.tsx`.

Every section sets `data-theme="dark"` or `"light"`; add the attribute to any new section.
