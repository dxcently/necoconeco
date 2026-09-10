---
type: research
created: 2026-09-10
tags: [glass, css, svg, webgl]
---

# Liquid glass — three tiers

From https://freefrontend.com/css-liquid-glass/ and the refraction write-ups linked below.

| Tier | How | Cost | Browser reality |
|---|---|---|---|
| 1. Frosted | `backdrop-filter: blur() saturate()` + inset highlight + 1px border | ~free | everywhere |
| 2. Refractive | `backdrop-filter: url(#svg)` → `feImage` displacement map + split-channel `feDisplacementMap` (R/G/B offset = chromatic aberration), `feSpecularLighting` for the rim | medium; static map is cheap, per-frame map regen is not | **Chromium only** — Safari/Firefox ignore `url()` in `backdrop-filter` and fall back to tier 1 |
| 3. Shader | WebGL/Three (R3F + GLSL): screen texture sampled through a lens SDF, mouse-tracked | GPU; a canvas island | everywhere with WebGL, but it is a full JS island |

The "Liquid Glass Shader" pen on freefrontend is tier 3 (WebGL, lens + light flares). The "capsule" pen is tier 2 (feImage + RGB-split feDisplacementMap, lab() inset shadows). The "Apple Liquid Glass Effect" pen is tier 2 with feTurbulence + feSpecularLighting, no JS.

## Decision
- **Portals and cards: tier 2 with tier 1 fallback.** One shared `<svg>` filter def, `@supports` guard, Chromium gets refraction, everyone else gets frost. No JS.
- **The piano: no glass at all.** It is opaque by design (aero-plastic body, glossy caps). That also frees the whole glass budget for the panels.
- **Idle panels: tier 1. The active panel: tier 2.** Only one refractive surface at a time, so the budget holds however many keys there are.
- **Tier 3 reserved for one hero element** if the piano lens wants it later. Not in v1.

## Refraction math worth knowing
- `feDisplacementMap` is 8-bit per channel → ±127px max displacement.
- R channel = x offset, G = y. Offsetting each of R/G/B by a few px = cheap chromatic aberration.
- Real Snell's-law refraction needs a height-map → normal-map → displacement bake (kube.io does this); a radial gradient displacement map is "good enough" for a rounded rect.

## Sources
- https://kube.io/blog/liquid-glass-css-svg/
- https://dev.to/maxgeris/recreating-apples-liquid-glass-effect-on-the-web-with-css-svg-and-physics-based-refraction-5cek
- https://blog.logrocket.com/how-create-liquid-glass-effects-css-and-svg/
- https://html-in-canvas.dev/liquid-glass-effect/
