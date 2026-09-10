---
type: architecture
created: 2026-09-10
tags: [monorepo, pnpm]
---

# Monorepo layout

Decision: **Bun workspaces, no orchestrator.** (Bun over pnpm: one binary, and the bridge tool runs as plain TS. Trade-off table in the 2026-09-10 log.) One deployable app plus a few packages and a tool is under the threshold where Turborepo pays for itself. Add Turborepo when a second app or a slow multi-package build appears; Nx is off the table (built for teams, boundaries, distributed CI). pnpm is the reference path if Bun ever misbehaves at build time; switching is a lockfile swap.

```
necoconeco/
├── apps/
│   └── site/                 Astro 7 — the website. Only deployable.
│       ├── src/content/      blog + projects (written by the bridge)
│       ├── src/assets/       wallpapers, thumbnails
│       └── astro.config.mjs  output: 'static'
├── packages/
│   ├── glass/                framework-free CSS + the SVG refraction filter.
│   │                         tier-1/tier-2 primitives, @supports fallback.
│   ├── piano/                Svelte 5 island: keys, octave switch, Web Audio,
│   │                         MIDI. Emits key events; knows nothing about portals.
│   └── config/               shared tsconfig, eslint, tailwind preset (tokens).
├── tools/
│   └── obsidian-bridge/      scanner: marked notes → apps/site/src/content.
│                             runs on sakaki's timer, not in the site build.
├── docs/                     Mneme vault — NOT a workspace package. index at
│   └── wiki/                 docs/wiki/index.md. Same repo so decisions travel
│                             with the code.
├── package.json              workspaces: [apps/*, packages/*, tools/*] + catalog
├── bun.lock
├── flake.nix                 devShell: bun, node 24, vips (sharp), git
├── .envrc                    use flake (direnv)
└── .github/workflows/        build + deploy on push (or sakaki does it)
```

## Rules
- **`apps/site` depends on packages; packages never depend on apps** and never on each other except `config`.
- **`packages/piano` is UI-only.** Portals live in `apps/site` (they are site content). The piano emits `noteon`/`noteoff`/`octave` events; the site maps them to panels. Keeps the piano reusable and testable alone.
- **`packages/glass` ships CSS, not components.** Astro and Svelte both consume it; no framework lock-in on the visual layer.
- **`tools/obsidian-bridge` writes into `apps/site/src/content` and commits.** It is a workspace package so it can share `config` and be run with `bun run --filter`, but it is never a build-time dependency of the site.
- **`docs/` is not in the workspace glob.** Mneme serves it; Bun ignores it.
- **Versioning:** none. Single deployable, no publishing to npm, no changesets. Everything is `workspace:*`.
- **Catalogs:** use `package.json` `workspaces.catalog` for shared versions (astro, svelte, tailwind, typescript) so bumps happen in one place.

## Dev shell
`nix develop` (or direnv) gives bun 1.3, node 24, vips + pkg-config for a from-source sharp, git. Nothing global is assumed. `flake.nix` at the repo root.

## Sources
- https://www.pkgpulse.com/guides/best-monorepo-tools-2026
- https://www.pkgpulse.com/guides/javascript-monorepos-2026-best-practices-pitfalls
- https://chenguangliang.com/en/posts/blog193_monorepo-practice-from-zero-to-production/
- https://blog.glen-thomas.com/software%20engineering/2025/10/02/mastering-pnpm-workspaces-complete-guide-to-monorepo-management.html
