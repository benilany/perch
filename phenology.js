// phenology.js - per-species seasonal status, keyed by scientific name.
// Fields: k 'bird' or 'non-bird' (non-bird entries are skipped); st standing
// status line; rs 'regular' | 'rare' | 'out-of-range'; note one-liner (shown
// for out-of-range strays); br [startMonth, endMonth] breeding window;
// mig [[m1, m2], ...] migration windows (month numbers, Dec-Feb wraps allowed).
// The Perch turns these into the meta line's status beat: "nesting season",
// "likely on fall passage", the standing status, or the stray note.
// This stub holds three examples; build the full table for your region's
// species list from any source you trust.
window.PERCH_PHENOLOGY = {
  "Cardinalis cardinalis": {"k": "bird", "br": [3, 8], "rs": "regular",
    "note": "Backyard mainstay; sings from high perches from late winter.",
    "st": "year-round resident & breeder"},
  "Turdus migratorius": {"k": "bird", "br": [4, 7], "mig": [[2, 4], [10, 11]],
    "rs": "regular",
    "note": "Lawns and fruiting trees; roaming flocks in the cold months.",
    "st": "year-round, numbers swell in migration"},
  "Bombycilla cedrorum": {"k": "bird", "rs": "regular",
    "note": "Roams for berries; here one hour, gone the next.",
    "st": "nomadic year-round visitor"}
};
