# The Perch

A wall-mounted "now showing" view for a [BirdNET-Go](https://github.com/tphakala/birdnet-go)
listening station: one bird at a time, big, with its name, its rhythm, and the
day's story. Built to hang on a wall as a framed kiosk tablet and be glanced
at, not operated.

Beyond the live view, the Perch fills the quiet hours with **the shows**,
lull-time sequences composed from your own station's data:

- **night**: "Last night, while you slept", a replay of the overnight callers,
  repeated a few times through the morning.
- **chorus**: a recap of this morning's dawn chorus.
- **garden**: the garden's hour, a plant-forward interlude tying birds to the
  plants that support them.
- **book**: the visitor's book at dusk, the day's illustrated ledger with
  tallies and a date seal.

Shows run only in genuine lulls (no new arrival for a configurable stretch),
never overnight, and any live arrival aborts them instantly. Priority is
always: live bird, then scheduled shows, then lull shows.

## What's in the frame

- A featured-bird view with a display-serif nameplate, status meta line, and
  two rhythm dials: a season dial (which seasons this bird owns, drawn as
  inline woodblock-style glyphs) and a day dial (an offline-computed sun arc
  with the bird's hour-by-hour rhythm).
- Day-pins: a first-of-season or rare arrival is pinned into the rotation
  until midnight so a newcomer is not drowned out by the regulars.
- Fail-up behavior everywhere: an unreachable station falls back to cached
  data, then to a built-in gallery; a missing image falls back through poses
  and cutouts to a clean typographic name card. The wall never goes blank and
  never shows a broken-image glyph.

## Requirements

- A running BirdNET-Go instance (the v2 REST API; its open CORS lets the
  browser fetch it directly).
- Any static file server. There is no build step.
- Serve over HTTP to match an HTTP station URL; an HTTPS page pointed at an
  HTTP station is blocked as mixed content.

## Install

1. Copy this repo to any web root and serve it.
2. Edit `config.js`: set `birdnetGoUrl` to your station (or leave empty when
   the page is served from the same host), and set `lat`/`lon` to your yard
   (the sunrise math behind the day dial and the show windows uses them).
3. Open `ambient.html`. That is the whole install.

Out of the box it runs in name-card mode: no images are bundled, and every
visual falls back to typography by design. `assets/README.md` documents the
slug-keyed folder contract for adding your own illustrations, thumbnails,
plant stamps, and song clips.

## Data files

Five small manifests feed the richer features; each ships as a documented
stub you can regenerate for your own region and garden:

- `phenology.js`: per-species seasonal status (breeding and migration windows
  drive the meta line's "nesting season" / "on passage" beats).
- `flora.js` + `flora-manifest.js`: bird-to-plant ties for the garden show
  and the meta line's flora clause, per station key.
- `aliases.js`: taxonomy-drift map so renamed genera still find their art.
- `audio-manifest.js`: which species have a local song clip.

Empty or stub manifests are fully supported: features hide or simplify,
nothing errors.

## The kiosk tablet

Any tablet running a kiosk browser works. The pattern: fullscreen, locked to
`ambient.html`, screen always on, auto-reload on a hiccup, and a battery
charge cap if the device supports one (a wall tablet lives at 100% duty
cycle). Double-tapping the center of the frame fires an optional local HTTP
trigger (`127.0.0.1:8080/walloff`) for a kiosk-automation app to turn the
screen off; without one the tap is a harmless no-op.

## Dev doors

- `?show=<night|chorus|garden|book>` force-runs one show past every gate;
  add `&hold=1` to keep its last slide up.
- `?station=<key>` pins a multi-station deploy (see `config.js`).
- `window.__perchShowState` is the live state peephole in the console.

## License

MIT. See `LICENSE`. Third-party credits in `SOURCES.md`.
