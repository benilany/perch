# assets

No art is bundled: the Perch runs fully on its typographic fallbacks (a clean
name card for the featured bird, tally-only rows in the visitor's book,
text-only flora rows, inline-SVG season glyphs). Drop your own art into these
folders to dress it up; every file is keyed by species slug (lowercase
scientific name, spaces to hyphens, e.g. `cardinalis-cardinalis.png`).

- `illustrations/<slug>.png` - the perched plate; `<slug>-2.png` - the flight
  pose (used below the sit-confidence threshold).
- `cutouts/<slug>.png` - photo-cutout fallback when no illustration exists.
- `thumbs/<slug>.png` - small ledger thumbnails for the visitor's book
  (about 104 px wide works well).
- `flora/<file>.png` - plant stamps, referenced by `flora-manifest.js`.
- `audio/<slug>.mp3` - song clips, referenced by `audio-manifest.js`. Mind
  the license on anything you source; most guide recordings are personal-use
  only and must not be committed to a public repo.

The image fallback chain per bird is: chosen pose, other pose, cutout, name
card. A missing file anywhere in the chain degrades cleanly; it never breaks
the wall.
