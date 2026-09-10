---
type: design
created: 2026-09-10
tags: [frutiger-aero, tokens, claude-design]
---

# Aesthetic — Frutiger aero, 2026 glass

Direction: mid-2000s aero optimism (sky blue → grass green gradients, lens flares, bubbles, glossy pills, Frutiger/Segoe-ish humanist sans) rendered with 2026 liquid-glass surfaces instead of 2007 gloss-bevels.

## Wallpapers (layer 0)
Real images, not gradients. Sources to pull from (all need licence checks before shipping):
- Frutiger Aero archive / Aero-era wallpaper packs (Vista/7 default sets, Sony VAIO, Nokia, Wii-era)
- Own renders: Blender glossy grass + water + bubbles, or a quick Midjourney/Flux pass with "frutiger aero wallpaper 2007, glossy, lens flare"
- Unsplash/Pexels macro dew, underwater bubbles, skyscapes as fallbacks
Format: AVIF + WebP via `astro:assets`, ≤ 2560px wide, LQIP placeholder. One per page/octave, in `src/assets/wallpapers/`.

## Panel anatomy (Frutiger aero widget)
```
┌──────────────────────────────┐  ← 1px bright inner rim
│ ░░░░░ hard-edged gloss ░░░░░ │  ← top ~45%: white at 35% → 0%, straight cut, not a soft fade
│                              │
│          title               │  ← humanist sans, no bubble/orb accents
│          [thumbnail + glow]  │  ← soft coloured glow behind the image
│                              │
└──────────────────────────────┘  ← octave tint: sky / grass / sunset, ~25% alpha
        refraction (tier 2) of the wallpaper underneath
```

## Tokens (draft — Claude Design refines)
- sky: `#7ecbff` → `#c9f0ff` ; grass: `#8ee37a` → `#2fa84f` ; sun: `#fff3b0`
- glass: white at 12–18% alpha, 1px rgba(255,255,255,.45) top border, blur 12–16px, saturate 1.4
- rim: specular highlight top-left, soft shadow bottom-right
- type: a humanist sans (Frutiger-adjacent free: *Hind*, *Nunito Sans*, or system `Segoe UI`)
- radius: pills 999px, panes 20px

## Other pages — intent only
The piano + panel field is the startpage's thing. Every other page should feel like it came from the same OS: a wallpaper behind, content on aero-widget surfaces, the same tints and type, gloss + rim on cards and nav. Calmer than the startpage — fewer surfaces, no refraction budget spent on reading pages. Nothing more decided yet.

## Handed to Claude Design
1. Startpage composition — wallpaper choice, piano placement, panel grid + margins.
2. Portal panel — the aero widget itself (hidden / revealed / pinned states), per-octave tint.
3. Piano key — white and black key surfaces, pressed state.
4. Blog post page and portfolio card, so the inner pages match the shell.

Code owns: filter defs, parallax timing, audio, routing. Design owns: colour, spacing, type, the look of each state.
