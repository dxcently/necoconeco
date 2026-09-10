---
type: plan
created: 2026-09-10
status: todo
---

# Obsidian → static site bridge

Intent: write in Obsidian, mark a note as publishable, and it shows up on the blog without touching an admin UI or a terminal.

## Tasklist
- [ ] Decide the publish marker: a tag (`#publish`), a frontmatter field (`publish: true`), or a folder (`Blog/`). Frontmatter is the most explicit; tag is the least friction.
- [ ] Decide which vault. Not MAGI unless the User says so — a dedicated notes folder or the `necoconeco` docs vault.
- [ ] Sync path: Syncthing already replicates vaults to sakaki. Confirm the chosen folder is in a synced share and lands at a known path.
- [ ] Scanner: a small script (Python or a Rune/Melete skill) that walks the synced folder, picks notes carrying the marker, and converts them → `src/content/blog/<slug>.md`: rewrite Obsidian double-bracket wikilinks to site links, copy referenced images into `src/assets/`, map frontmatter (title, date, tags, draft).
- [ ] Idempotent: same note → same file; a removed marker → file deleted (unpublish).
- [ ] Trigger: systemd timer on sakaki (e.g. every 15 min) — or Melete `schedule_recurring` if the scan should run as a dispatched job.
- [ ] Commit + push to the site repo only when something changed.
- [ ] Deploy: CI builds on push, or sakaki builds locally and rsyncs `dist/` into the nginx root. Pick one.
- [ ] Preview: `draft: true` notes render only on a local/preview build.
- [ ] Guardrails: never publish a note without the marker; log every publish/unpublish; the User's prose is never rewritten, only wikilinks and asset paths.

## Not doing
- Any web admin. If phone posting matters later, Obsidian mobile + Syncthing already covers it.
