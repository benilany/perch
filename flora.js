// flora.js - bird -> supporting-plants map, per station key.
// Edge fields: plant (common name), edge ('eats-fruit' | 'eats-seed' |
// 'eats-nuts' | 'sips-nectar' | 'hunts-insects' | 'shelters-in'), season
// ('year-round' | 'growing-season' | calendar seasons, comma-separated),
// confidence, phrase (rendered verbatim; keep it present-tense and honest:
// these are species-level ties, not observations from your yard).
// Ordered strongest-first per bird. This stub holds one station and two
// birds; build yours from your own planting list.
window.PERCH_FLORA = {
  "yard": {
    "Spinus tristis": [
      {"plant": "Purple coneflower", "edge": "eats-seed",
       "season": "year-round", "confidence": "explicit",
       "phrase": "eats purple coneflower seed"}
    ],
    "Archilochus colubris": [
      {"plant": "Bee balm", "edge": "sips-nectar",
       "season": "growing-season", "confidence": "explicit",
       "phrase": "sips bee balm nectar"}
    ]
  }
};
