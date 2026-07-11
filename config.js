// The Perch - user configuration. Loaded before ambient.html's inline script.
window.AV_CONFIG = {
  // Base URL of your BirdNET-Go instance (no trailing slash). Leave '' (empty)
  // to auto-derive it as the host this page is served from, on port 8080.
  // Set it explicitly if BirdNET-Go runs elsewhere or on another port,
  // e.g. 'http://192.0.2.10:8080'.
  birdnetGoUrl: '',

  // Sitting-or-flying rule. A species shows its perched illustration when its
  // best detection confidence is at or above this value; below it, the bird
  // renders in its flight pose (when a flight illustration exists). The idea:
  // a loud, unmistakable bird is probably settled nearby; a faint, uncertain
  // one is just passing through. 0 = everyone perches, 1.01 = everyone flies.
  sitConfidence: 0.90,

  // The yard's coordinates, for the offline sunrise/sunset math behind the
  // day dial and the show windows. The default is New York City; set your own
  // (rough town-level precision is plenty).
  lat: 40.71,
  lon: -74.01,

  // Optional signature: a faint artist's mark in the top-right corner of the
  // paper. '' hides it.
  signature: '',

  // Wall extras. wall: { song: false } hides the birdsong play button even
  // when a clip exists in the audio manifest.
  wall: {},
};

// Noise-class blocklist. BirdNET's model emits a handful of NON-animal "sound
// event" pseudo-species alongside real birds (machine and human noise it was
// trained to recognize). These have no art, so the no-art fallback would print
// them as a bare text nameplate ("Engine", "Fireworks"), a spell-breaker on a
// nature wall. Explicit list, matched on scientific_name (case-insensitive,
// exact). Real animals carry a two-word Latin binomial, are not listed, and
// keep showing. NOTE: 'Dog' is BirdNET's barking-noise class; pull it out if
// you'd rather a neighbor's dog earn a nameplate.
window.AV_NOISE = [
  'Dog', 'Engine', 'Fireworks', 'Gun',
  'Human non-vocal', 'Human vocal', 'Human whistle',
  'Noise', 'Power tools', 'Siren',
];

// Per-station binding (optional). One deploy can serve several stations: pin
// each wall's station explicitly with ?station=<key> and map the key to its
// BirdNET-Go URL here. A page without ?station= always uses the default above.
// The resolved station key also scopes ambient.html's offline cache, so two
// walls never hydrate each other's birds on an offline boot. Deliberately no
// storage or persistence: explicit param only.
(function () {
  var STATIONS = {
    // 'lake': 'http://192.0.2.20:8080',
  };
  var st = new URLSearchParams(location.search).get('station');
  if (st && STATIONS[st]) window.AV_CONFIG.birdnetGoUrl = STATIONS[st];
  window.AV_STATION = (st && STATIONS[st]) ? st : 'yard';
  if (!st) return;
  // In-page nav links carry the param through, so a pinned wall stays pinned.
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!/^(\.\/|ambient\.html)/.test(h)) return;
      var u = new URL(h, location.href);
      u.searchParams.set('station', st);
      a.setAttribute('href', u.pathname + u.search);
    });
  });
})();

// The shows: lull-time view sequences on the Perch.
// enabled: which shows run ('night' = the "last night while you slept" morning
// replay, 'chorus' = this morning's chorus, 'garden' = the plant-forward
// garden's hour, 'book' = the dusk visitor's book). lullMin: minutes of yard
// silence before a lull show may enter. showGap: minutes between lull shows.
// morningEnd: the night replay repeats until this hour. nightStart/nightEnd:
// the overnight window the night show narrates (lull shows never run inside).
//
// The three cycle* knobs tune the QUIET-CYCLE VARIETY LADDER, which the Perch
// runs during a lull to decide WHICH birds rotate:
//   cycleTarget  - distinct-bird floor; the wall reaches back into past days
//                  ONLY when today + last night are thinner than this (6 = a
//                  genuinely quiet day). A normal 6-8 bird day never reaches.
//   reachMaxDays - how far back "remembered" reach may look before falling to
//                  the all-time regulars.
//   reachPull    - how many remembered birds reach adds, at most (shallow:
//                  continuity, not a crowd).
// All read with ambient.html defaults, so omitting them keeps 6 / 7 / 3.
//
// arrivalCooldownMin - the LIVE-ARRIVAL anti-monopoly window. A creature that
//   just took the glass as a live "heard just now" arrival can't re-grab it
//   that way again for this many minutes; in between, the lull cycle carries
//   the variety and it still appears there at 1-of-N weight. Tames an all-night
//   singer (a snowy tree cricket, ~1 detection / 30s at night) without dropping
//   it. A genuinely NEW species always wins instantly (cooldown is per-species).
//   Per-station overridable; omit to keep 5.
window.AV_SHOWS = {
  enabled: ['night', 'chorus', 'garden', 'book'],
  lullMin: 45,
  showGap: 20,
  morningEnd: 10,
  nightStart: 23,
  nightEnd: 6,
  cycleTarget: 6,
  reachMaxDays: 7,
  reachPull: 3,
  arrivalCooldownMin: 5
};
