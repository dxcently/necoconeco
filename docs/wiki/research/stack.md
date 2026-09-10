---
type: research
created: 2026-09-10
tags: [astro, stack]
---

# Stack

| Layer | Pick | Why |
|---|---|---|
| Framework | Astro 7 (7.3.2, 2026-09-08) | Zero JS by default; islands for the piano + admin only |
| Islands | Svelte 5 | Smallest familiar runtime; Web Audio + pointer state fits its reactivity |
| Styling | Tailwind v4 + hand-rolled glass utilities | Liquid-glass libs are thin wrappers over `backdrop-filter`; not worth a dep |
| Parallax | CSS scroll-driven animations; Lenis only if smoothed scroll is wanted | 0 KB, cross-browser in 2026. GSAP ScrollTrigger (~55 KB) held in reserve |
| Auth | **none** | Dropped 2026-09-10: no admin, no server, no attack surface. Neocities-style: posting = files in git |
| Content | Content Collections (md/mdx) | Posts land in `src/content/` from the Obsidian→git bridge (see roadmap) |
| Output | `output: 'static'` | Plain files; host anywhere (nginx on sakaki, Pages, Neocities) |

## Publishing model (Neocities-style)
No admin login. The site is static output; publishing is a file change reaching the repo. Reference: Neocities is HTML/CSS/JS only on every plan, sites are generated locally and pushed (CLI or CI). Webrings are a JSON member list + a footer widget — later.

## Ruled out
- **Admin panel / Better Auth / SQLite** — decided against; see Publishing model.
- **Keystatic** — peer-dep pinned to Astro ≤5; Astro 6 issue closed unfixed.
- **Decap** — needs GitHub OAuth / Netlify Identity, ships a React admin bundle.
- **Next.js** — React on every page.
- **SvelteKit** — runtime per route; fine, but Astro islands are strictly lighter for a content site.

## Glass performance rules
- blur ≤ 16px; 3–4 glass surfaces per viewport
- animate `transform`/`opacity`, never `backdrop-filter`
- honour `prefers-reduced-transparency` and `prefers-reduced-motion`
- 30% film behind any text sitting on glass

## Sources
- https://pockit.tools/blog/nextjs-vs-remix-vs-astro-vs-sveltekit-2026-comparison/
- https://github.com/withastro/astro/releases
- https://dev.to/nickbenksim/the-effect-of-frosted-glass-glassmorphism-in-pure-css-in-2026-jp0
- https://mintec.co/blog/scroll-driven-view-transitions-css-2026/
- https://better-auth.com/docs/integrations/astro
- https://github.com/Thinkmill/keystatic/issues/1515
