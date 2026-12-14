# Portal panel — design sheet

Live sheet: [portal-panel/portal-panel.dc.html](portal-panel/portal-panel.dc.html)
Open it in a browser directly; `support.js` and `image-slot.js` sit beside it and must stay in the same folder.

## What is on the sheet

Newest options are at the top.

- **7a — text panel.** Refraction shell from 1a with a ~90% opaque well inset for body copy. Heading in Geo sits on the glass above the well; the well carries inner shading on all four edges so it reads inlaid.
- **6a — NC25 controller.** Matte black shell, glossy keys/buttons/slider caps, four inlaid knobs, recessed olive LCD in a mitered bezel, keybed in a beveled well. Pitch bend and vibrato rest centered, drag freely and spring back with velocity. Cat mark + `necoconeco` wordmark silkscreened at the left.
- **5a — nav bar.** One glass pill: `home / about / projects / blog / share`, current page pressed, search icon and action button at the right. Glass cat mark + wordmark to its left, both masked out of the tile fill.
- **4a–4e — portal render cards.** 300×560 full-bleed cards over live renders at 56% zoom with a drop slot underneath. Titles: Helvetica on 4a/4b, Nunito Sans Black on 4e.
- **1a–3x — earlier glass explorations.** Refraction vs. frost, edge bands, chromatic fringing.

## Rules the sheet follows

- **Glass = refraction, not blur.** Blurred tile underneath, stretched edge bands at the sides, red/blue fringes, diagonal sheen, top-lit falloff. No `backdrop-filter` frost.
- **Text never sits on raw glass.** Body copy goes in a near-opaque well with inner shading; headings and meta may sit on the glass.
- **Type.** Geo for panel headings, Prosto One for the wordmark, Nunito Sans for body and nav, IBM Plex Mono for labels and captions.
- **One gloss recipe.** Elliptical cap highlight (`radial-gradient(112% 78% at 50% 2%)`), light return along the bottom edge, neutral hairline instead of a blue ring. Used on nav pills, controller buttons, keys, slider caps.
- **Tile fill.** Everything cut from glass masks the same `--np-tile` background, offset by `--np-tx`/`--np-ty` so it parallaxes with the pointer.
