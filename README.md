# Flucta — Marketing Site

Single-page marketing site for Flucta ("Life after GPUs"), built from the Figma design
[Flucta INTERNAL](https://www.figma.com/design/r7csnjzOaykrnF4cBJs1aF/Flucta--INTERNAL-?node-id=14283-3991).

## Stack

- **Next.js 16** (App Router, static output) + **TypeScript**
- **Tailwind CSS v4** with design tokens in `app/globals.css` (`--color-ink`, `--color-blue`, `--color-sky`, `--color-mist`)
- **GSAP + ScrollTrigger** — scroll reveals (`data-reveal`, `data-reveal-group`, `data-bars` attributes, wired in `components/ScrollFx.tsx`)
- **Lenis** — smooth scrolling + anchor navigation (`components/SmoothScroll.tsx`)
- **Space Grotesk** via `next/font`

## Development

```bash
npm run dev    # http://localhost:3000
npm run build  # production build (static)
npx eslint .   # lint
```

### QA helpers

- `?static=1` — disables smooth scroll and scroll animations (everything visible immediately); useful for visual diffing and screenshot tools.
- `node scripts/screenshot-pages.mjs <outDir>` — full-page desktop (1440) + mobile (375) screenshots via Playwright (dev server must be running).
- `node scripts/verify-animations.mjs` — end-to-end animation smoke test (Lenis active, reveals fire, anchors glide, navbar swaps).

## Structure

```
app/            layout (SEO metadata, font), page, sitemap, robots, 404
components/     Navbar, SmoothScroll, ScrollFx, SectionHeader
components/sections/   Hero, Thesis, HowItWorks, Difference, People, BackedBy, Faq, FooterCta
lib/data.ts     stats, chart data, roadmap tiers, team, backers, FAQ copy
public/images   renders/photos exported from Figma
public/icons    logos + UI icons exported from Figma
Design Figma Screenshot/   reference exports used for visual verification
```

Accessibility & motion: animations respect `prefers-reduced-motion`; content is fully
visible without JavaScript.
