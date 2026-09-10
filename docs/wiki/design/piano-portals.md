---
type: design
created: 2026-09-10
tags: [piano, portals, interaction]
---

# Piano ↔ portals

> **Scope: the startpage only.** Everything below describes `/`. Other pages (blog, projects, about, admin) share the theme — wallpaper layer, aero-widget surfaces, the same tokens — but do not carry the piano or the panel field. No specifics for them yet; intent only, see [[aesthetic#Other pages]].


```
  z-order (back → front)

  ┌──────────────────────────────────────────────────────────────────────┐
  │ layer 0  WALLPAPER — a real image (aero-era photo/render), not a CSS  │
  │          gradient. Visible as the MARGIN around the field and in the  │
  │          gutters; the glass panels refract it.                        │
  │                                                                       │
  │   ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐            │
  │   │ layer 1   │ │ portal    │ │ portal    │ │ portal    │            │
  │   │ portal    │ │ (hidden)  │ │ REVEALED  │ │ (hidden)  │  glass     │
  │   │ (hidden)  │ │           │ │ ▲ shown,  │ │           │  panels,   │
  │   │           │ │           │ │   refract │ │           │  one per   │
  │   │           │ │           │ │   + title │ │           │  key,      │
  │   │           │ │           │ │   + thumb │ │           │  side by   │
  │   │           │ │           │ │           │ │           │  side      │
  │   │           │ │  ┌────────┴─┴───────────┴─┴────────┐  │            │
  │   │           │ │  │ layer 2  PIANO — OPAQUE, floats │  │            │
  │   │           │ │  │ over the panels, casts shadow   │  │            │
  │   │           │ │  │ ┌──┐ ╔══╤═╤══╤═╤══╤══╤═╤══╤═╤══╗ │  │            │
  │   │           │ │  │ │OCT ║  │▓│  │▓│  │  │▓│  │▓│  ║ │  │            │
  │   │           │ │  │ │-/+│ ║  └─┘  └─┘  │  └─┘  └─┘  ║ │  │            │
  │   │           │ │  │ │[3]│ ╚══ one octave shown ══════╝ │  │            │
  │   │           │ │  │ └──┘  ← octave switch, MIDI-style │  │            │
  │   │           │ │  └──────────────────────────────────┘  │            │
  │   └───────────┘ └───────────┘ └───────────┘ └───────────┘            │
  │                                                                       │
  └──────────────────────────────────────────────────────────────────────┘
      ▲ margin = layer 0 showing through
```

## Model
- **Key = route.** Each white key maps to a destination (a page section, a project, an external site). Black keys are free for later (variants, easter eggs) — in v1 they only sound.
- **Octave = section.** Octave 3 → portfolio/projects, octave 4 → blog/writing, octave 5 → about/links. The piano shows **one octave at a time**, like a real MIDI controller.
- **Octave switch lives on the piano.** In the left-hand control strip, where a MIDI keyboard puts pitch-bend / mod and its OCT −/+ buttons: a physical-looking rocker or two buttons with a small LED readout (`-1 · 0 · +1` or the section name). Flipping it swaps which section the keys map to and which panels the field shows. A short pitch-slide sound sells the switch. The `z`/`x` computer keys and MIDI octave buttons drive the same control.
- **Layer 0 is a wallpaper.** An actual image (aero-era: glossy grass hill, water + bubbles, lens-flared sky, macro dew, Vista/7-era renders), swappable per page or per octave, served via `astro:assets` in AVIF/WebP with a blurred LQIP while it loads. The parallax moves the image, and the glass panels are refracting *it*, which is what makes tier 2 worth having.
- **Portals = a field of panels.** Rectangular glass panels sit side by side (a row on wide screens, a grid on narrow) between the aero background and the piano. Together they span nearly the whole page; a margin around the field and gutters between panels let layer 0 show through, so the parallax is visible at the edges. One panel per white key, ordered like the keys. **Each panel owns a fixed slot.** Slots never resize, merge, or overlap; the grid is the grid.
- **Hidden vs revealed.** A panel with no key activity is *absent*: its slot is empty and shows layer 0. The hovered/played key's panel *appears* in its slot (fade + a few px rise, tier 2 refraction on, title + thumbnail). Switching keys hides one and reveals another; nothing slides across or changes size. Animate opacity/transform only, never the filter.
- **Panels are Frutiger aero elements, not flat glass cards.** Each one reads like a 2007 widget: rounded rect, top-half specular sheen (a hard-edged gloss highlight, not a soft gradient), 1px bright inner rim, saturated translucent tint per octave (sky blue / grass green / sunset orange), a soft coloured glow behind the thumbnail, humanist sans title. The 2026 part is the refraction under it; the 2007 part is everything on top.
- **The piano is opaque.** No glass on the piano. Solid aero-plastic body, glossy key caps, a real drop shadow onto the panels below. It floats centred in front of the field and always reads, whatever the panels behind it are doing.
- **Hover = preview.** Hovering a key sounds it softly and reveals that key's panel in its slot. Panel text sits in the panel's upper region, clear of the piano's band. Leaving with no key hovered hides it again.
- **Play (click / keydown / MIDI note-on) = commit.** The revealed panel *stays* revealed (pinned) after the pointer leaves, and its content becomes interactive: links, a "open" affordance, scrollable preview inside the panel. Playing more keys pins more panels, each in its own slot, so the field fills up as you play. Playing a pinned key again unpins it. No panel ever grows; the page below the field is where a pinned panel's "open" leads (in-page section or external site). Chords are not a thing in v1.
- **Keyboard**: computer keys `a s d f g h j k` = white keys of the current octave, `w e t y u` = black; `z`/`x` shift octave. Same mapping every piano app uses, no surprises.
- **MIDI**: Web MIDI `note-on` → same handler as click. Progressive: if `navigator.requestMIDIAccess` is absent, nothing changes.

## Audio
- Web Audio, one `AudioContext` created on first gesture (autoplay policy).
- v1 voice: one oscillator (triangle) + short ADSR + a touch of lowpass. Synth, not samples, so no asset weight. Samples later if wanted.
- Master gain low. A mute toggle lives on the piano.

## State machine (per key)
```
hidden ──hover──▶ revealed ──leave──▶ hidden
  │                  │
  └─────play─────────┴──play──▶ pinned ──play again / esc──▶ hidden
                                  │
                                  └── "open" ──▶ section / external
```

## What this is not
- Not a sequencer, not polyphonic navigation, not a game. One key, one portal.
