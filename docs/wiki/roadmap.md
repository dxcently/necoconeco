---
type: plan
created: 2026-09-10
---

# Roadmap — build order

Each step ships something visible. Nothing below depends on a step after it.

1. ~~**Scaffold**~~ ✅ 2026-09-10 — monorepo per [[wiki/architecture/monorepo|architecture/monorepo]]: pnpm workspace + catalog, `apps/site` (Astro 7 + Svelte 5 + Tailwind v4, static output, empty pages `/`, `/blog`, `/projects`, `/about`), empty `packages/{glass,piano,config}`, `tools/obsidian-bridge` stub. First commit.
2. **Glass primitives** — `packages/glass`: tier-1 frost classes and the shared SVG refraction filter with `@supports` fallback. A styleguide page at `/dev/glass` to eyeball them.
3. **Aero background** — layered gradient/bubble/flare backdrop with CSS scroll-driven parallax. `prefers-reduced-motion` respected.
4. **Piano v1** — `packages/piano`, Svelte island: one octave, mouse + computer-keyboard input, Web Audio synth voice, mute. No portals yet.
5. **Portals** — pane per key, hover reveal, play commits (in-page section scroll). Two octaves, section separators.
6. **Claude Design pass** — hand over items in [[wiki/design/aesthetic|design/aesthetic]]; fold tokens back into Tailwind theme.
7. **Content** — content collections for blog + projects; list and detail pages; RSS.
8. **Obsidian → site bridge** — see [[obsidian-bridge]]. Syncthing already moves the vault to sakaki; a timer job on sakaki scans for notes tagged/marked for publishing, converts them to content-collection entries, commits, and triggers a deploy. No admin UI anywhere.
9. **MIDI** — Web MIDI note-on → play handler. Progressive.
10. **Deploy** — static files served by nginx on sakaki (or Pages). Build on push / on the bridge timer.
11. **Webrings** — later. Footer widget for rings joined; optional own ring = JSON member list in the repo.
