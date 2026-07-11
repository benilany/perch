// flora-view.js - shared flora render helpers (hand-written; flora.js is
// generated and gets clobbered on regen, so view logic lives here).
// Load order: after config.js + flora.js + flora-manifest.js, before apt.js /
// the ambient inline script. Consumers: the Perch meta clause + tap-card
// (ambient.html) and the collage detail modal (apt.js).
//
// Honesty rule: every flora tie is COMPUTED at species level, not an
// observation from this yard. Phrases in flora.js are already written
// present-tense ("takes the cherry laurel fruit") - render them verbatim,
// never invent claims, never past-tense, no confidence badges on glass.
(function () {
  'use strict';

  var CAL_SEASONS = ['spring', 'summer', 'fall', 'winter'];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // All flora edges for a species at the CURRENT station (AV_STATION from
  // config.js). Ordered strongest-first by
  // construction; no slugify, sci name is the key.
  window.perchFlora = function (sci) {
    var byStation = (window.PERCH_FLORA && window.PERCH_FLORA[window.AV_STATION]) || {};
    return byStation[sci] || [];
  };

  // Current calendar season in FLORA's vocabulary ('fall', not the dial's
  // 'autumn'). Meteorological boundaries: Mar–May spring, Jun–Aug summer,
  // Sep–Nov fall, Dec–Feb winter.
  window.perchSeasonNow = function () {
    var m = new Date().getMonth(); // 0-11
    if (m >= 2 && m <= 4) return 'spring';
    if (m >= 5 && m <= 7) return 'summer';
    if (m >= 8 && m <= 10) return 'fall';
    return 'winter';
  };

  // Season filter - FAILS OPEN. Only narrows when it positively knows a
  // calendar season that is not now: 'year-round', 'uncertain', an empty
  // season, or any future token the enrichment invents always pass;
  // 'growing-season' passes spring+summer+fall (insects fly into October).
  window.perchSeasonPass = function (edge, now) {
    var raw = (edge && edge.season) ? String(edge.season) : '';
    var tokens = raw.split(',');
    var recognized = false;
    var i, t;
    for (i = 0; i < tokens.length; i++) {
      t = tokens[i].replace(/^\s+|\s+$/g, '');
      if (t === now) return true;
      if (t === 'growing-season') {
        recognized = true;
        if (now !== 'winter') return true;
      } else if (CAL_SEASONS.indexOf(t) !== -1) {
        recognized = true;
      }
    }
    return !recognized;
  };

  // Stamp path for a plant common-name, or null when no stamp is bundled.
  window.perchStamp = function (plant) {
    var art = window.PERCH_FLORA_ART;
    return (art && art[plant]) ? ('assets/flora/' + art[plant]) : null;
  };

  // Stamp <img> onerror - mirrors apt.js __birdImgErr's terminal step: a
  // missing/404 stamp collapses to text-only, never a broken-image glyph.
  window.__perchFloraImgErr = function (img) {
    img.onerror = null;
    img.style.display = 'none';   // display, not visibility - collapse the
    // reserved stamp width so the phrase isn't left indented (the Perch stamp
    // has a fixed clamp() width; a hidden-but-laid-out box would push it).
  };

  // Relationship -> section label (read-more surfaces) and -> short verb (meta
  // beat). Design note: the stamp + plant NAME is enough - the section
  // header (or the meta verb) states the relationship ONCE, so we don't repeat
  // "takes the ... fruit" on every row. The label/verb still carries the honest
  // tie: the bird eats bugs IN the elm (not the elm), sips nectar FROM the sage.
  var FLORA_SECTIONS = [
    { label: 'Eats',             types: ['eats-fruit', 'eats-seed', 'eats-nuts'] },
    { label: 'Sips nectar from', types: ['sips-nectar'] },
    { label: 'Hunts insects in', types: ['hunts-insects'] },
    { label: 'Nests in',         types: ['shelters-in'] }
  ];
  function sectionIndex(edgeType) {
    var i, j;
    for (i = 0; i < FLORA_SECTIONS.length; i++) {
      for (j = 0; j < FLORA_SECTIONS[i].types.length; j++) {
        if (FLORA_SECTIONS[i].types[j] === edgeType) return i;
      }
    }
    return -1;
  }

  // Short present-tense verb-phrase for the Perch meta beat, honest per
  // relationship (plant lowercased to sit inside the meta sentence). An unknown
  // future edge type falls back to the composed phrase verbatim - never invent a
  // verb for a relationship we don't recognize.
  function shortClause(edge) {
    var plant = String((edge && edge.plant) || '').toLowerCase();
    switch (edge && edge.edge) {
      case 'eats-fruit':
      case 'eats-seed':
      case 'eats-nuts':      return 'eats ' + plant;
      case 'sips-nectar':    return 'sips ' + plant + ' nectar';
      case 'shelters-in':    return 'nests in ' + plant;
      case 'hunts-insects':  return 'hunts insects in ' + plant;
    }
    return (edge && edge.phrase) ? String(edge.phrase) : '';
  }

  // One short clause for the Perch meta line: a RANDOM pick among the season-passing
  // edges whose short verb-phrase fits (<= 26 chars, to keep the meta at 1-2 lines
  // between the dials). Random, not strongest-first, so the wall shows a bird's whole
  // larder over the day instead of the same plant every time: within a confidence/
  // edge-type tie the baked order is alphabetical, so "strongest-first" collapsed to
  // "eats american elderberry" for a third of one station's birds. paint()
  // calls this ONCE per bird-appearance, so the pick holds steady while the bird is on
  // the glass and re-rolls next time it comes up - variety over time, no mid-show flicker.
  // '' means nothing short enough passed the season filter, and the caller drops the beat
  // (suppress, don't overflow to a 3rd line). Escaped. Text only.
  window.perchClause = function (sci) {
    var edges = window.perchFlora(sci);
    if (!edges.length) return '';
    var now = window.perchSeasonNow();
    var cands = [], i, cl;
    for (i = 0; i < edges.length; i++) {
      if (!window.perchSeasonPass(edges[i], now)) continue;
      cl = shortClause(edges[i]);
      if (cl && cl.length <= 26) cands.push(cl);
    }
    if (!cands.length) return '';
    return esc(cands[Math.floor(Math.random() * cands.length)]);
  };

  // HTML for the "read more" surfaces (Perch tap-card + collage modal): the top
  // `cap` edges by rank, GROUPED into relationship sections (Eats / Sips nectar
  // from / Hunts insects in / Shelters in), each row just the stamp + plant name
  // (no repeated verb phrase). Sections render in a fixed
  // order (predictable placement: same info, same place); within a
  // section, strongest-first. UNFILTERED by season. opts = { cap: int (default 3),
  // withStamp: bool (default true) }. Structure + perch-flora-* classes only.
  window.perchRenderFlora = function (sci, opts) {
    opts = opts || {};
    var cap = (typeof opts.cap === 'number') ? opts.cap : 3;
    var withStamp = (opts.withStamp !== false);
    var edges = window.perchFlora(sci).slice(0, cap);
    if (!edges.length) return '';

    // Bucket the shown edges by section, preserving rank order within each.
    var buckets = [], overflow = [], i, j, s, st;
    for (i = 0; i < FLORA_SECTIONS.length; i++) buckets.push([]);
    for (i = 0; i < edges.length; i++) {
      s = sectionIndex(edges[i].edge);
      if (s >= 0) buckets[s].push(edges[i]); else overflow.push(edges[i]);
    }

    function stampImg(plant) {
      var stamp = withStamp ? window.perchStamp(plant) : null;
      return stamp ? ('<img class="perch-flora-stamp" src="' + esc(stamp) +
        '" loading="lazy" alt="" onerror="__perchFloraImgErr(this)">') : '';
    }

    var html = '';
    for (i = 0; i < FLORA_SECTIONS.length; i++) {
      if (!buckets[i].length) continue;
      html += '<div class="perch-flora-section"><div class="perch-flora-label">' +
        esc(FLORA_SECTIONS[i].label) + '</div>';
      for (j = 0; j < buckets[i].length; j++) {
        html += '<div class="perch-flora-row">' + stampImg(buckets[i][j].plant) +
          '<span class="perch-flora-phrase">' + esc(buckets[i][j].plant) + '</span></div>';
      }
      html += '</div>';
    }
    // Unknown edge types (future-proofing): keep the composed phrase verbatim in
    // its own section, so a new relationship never silently vanishes from the card.
    if (overflow.length) {
      html += '<div class="perch-flora-section">';
      for (i = 0; i < overflow.length; i++) {
        html += '<div class="perch-flora-row">' + stampImg(overflow[i].plant) +
          '<span class="perch-flora-phrase">' + esc(overflow[i].phrase) + '</span></div>';
      }
      html += '</div>';
    }
    return html;
  };
})();
