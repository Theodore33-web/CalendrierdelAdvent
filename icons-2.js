/* ==========================================================
   ICÔNES 2/4 — jours 9 à 16
   ========================================================== */
(function () {
  'use strict';

  const Icons = window.Icons;
  const W = Icons.wrap;

  /* 9 — Chaussette de Noël ------------------------------------- */
  Icons.raw.chaussette = W(`
    <defs>
      <linearGradient id="r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f0705f"/><stop offset="1" stop-color="#a51f19"/>
      </linearGradient>
      <linearGradient id="w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe8f7"/>
      </linearGradient>
    </defs>
    <path d="M50 4 L50 14" stroke="#e0953a" stroke-width="2.4"/>
    <g class="i-swing" style="transform-origin:50px 14px">
      <path d="M32 24 L66 24 L66 58 C66 66 74 68 82 74 C90 80 88 90 78 90 L52 90 C38 90 32 80 32 66 Z"
            fill="url(#r)" stroke="#8f1a15" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="28" y="14" width="42" height="14" rx="7" fill="url(#w)" stroke="#c9d6ec" stroke-width="2"/>
      <path d="M32 78 C40 86 56 86 66 80" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
      <path d="M36 40 L52 40 M36 50 L52 50" stroke="#1f7352" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="44" cy="58" r="4" fill="#f8cd6e"/>
      <path d="M44 54 L44 62 M40 58 L48 58" stroke="#e0953a" stroke-width="1.4"/>
      <path d="M40 30 C38 50 40 60 42 70" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>
    </g>
    <path class="i-twinkle" style="--d:.5s" d="M82 30 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
  `);

  /* 10 — Couronne de porte ------------------------------------- */
  (function () {
    let leaves = '';
    for (let i = 0; i < 18; i++) {
      const a = i * 20;
      const tone = i % 2 ? '#1f7352' : '#17583f';
      leaves += '<g transform="rotate(' + a + ' 50 50) translate(50 12)">' +
        '<path d="M0 0 C-7 6 -8 16 0 24 C8 16 7 6 0 0Z" fill="' + tone + '" stroke="#0f3d2c" stroke-width="1.2"/>' +
        '<path d="M0 3 L0 20" stroke="#0f3d2c" stroke-width="1" opacity=".6"/></g>';
    }
    let berries = '';
    [[50, 14], [82, 40], [74, 78], [32, 82], [18, 44]].forEach(function (p, k) {
      berries += '<g class="i-pulse" style="--d:' + (k * .3) + 's"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" fill="#d63a30" stroke="#8f1a15" stroke-width="1"/>' +
        '<circle cx="' + (p[0] - 1) + '" cy="' + (p[1] - 1) + '" r="1" fill="#fff" opacity=".8"/></g>';
    });
    Icons.raw.couronne = W(`
      <g class="i-bob">
        <circle cx="50" cy="52" r="34" fill="none" stroke="#0f3d2c" stroke-width="12" opacity=".35"/>
        <g transform="translate(0 4)">${leaves}${berries}</g>
        <g transform="translate(50 92)">
          <path d="M0 0 C-14 -10 -24 -2 -22 6 C-20 14 -6 10 0 0Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.4"/>
          <path d="M0 0 C14 -10 24 -2 22 6 C20 14 6 10 0 0Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.4"/>
          <circle r="4.6" fill="#f0705f" stroke="#8f1a15" stroke-width="1.2"/>
        </g>
      </g>
    `);
  })();

  /* 11 — Renne -------------------------------------------------- */
  Icons.raw.renne = W(`
    <defs>
      <linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b8814f"/><stop offset="1" stop-color="#7a4a20"/>
      </linearGradient>
    </defs>
    <g class="i-bob">
      <g stroke="#7a4a20" stroke-width="4" stroke-linecap="round" fill="none">
        <path d="M34 34 C28 22 22 18 16 10 M26 22 C20 22 14 20 12 16 M30 28 C24 30 20 28 16 26"/>
        <path d="M66 34 C72 22 78 18 84 10 M74 22 C80 22 86 20 88 16 M70 28 C76 30 80 28 84 26"/>
      </g>
      <ellipse cx="30" cy="44" rx="8" ry="5" transform="rotate(-30 30 44)" fill="url(#b)" stroke="#6a3f1a" stroke-width="1.6"/>
      <ellipse cx="70" cy="44" rx="8" ry="5" transform="rotate(30 70 44)" fill="url(#b)" stroke="#6a3f1a" stroke-width="1.6"/>
      <path d="M34 36 C34 30 42 28 50 28 C58 28 66 30 66 36 C66 52 62 64 56 74 C54 80 46 80 44 74 C38 64 34 52 34 36Z"
            fill="url(#b)" stroke="#6a3f1a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M40 60 C44 70 56 70 60 60 C62 72 56 82 50 82 C44 82 38 72 40 60Z" fill="#e7c9a3"/>
      <g class="i-blink">
        <circle cx="43" cy="46" r="3.6" fill="#fff"/><circle cx="57" cy="46" r="3.6" fill="#fff"/>
        <circle cx="43.6" cy="46.4" r="2" fill="#2a1a0c"/><circle cx="57.6" cy="46.4" r="2" fill="#2a1a0c"/>
      </g>
      <g class="i-pulse">
        <circle cx="50" cy="72" r="6.4" fill="#d63a30" stroke="#8f1a15" stroke-width="1.6"/>
        <circle cx="48" cy="70" r="1.8" fill="#fff" opacity=".85"/>
      </g>
      <path d="M44 64 C46 66 54 66 56 64" fill="none" stroke="#6a3f1a" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M36 80 Q50 92 64 80 L64 86 Q50 98 36 86Z" fill="#1f7352"/>
      <circle cx="50" cy="90" r="3" fill="#f8cd6e"/>
    </g>
  `);

  /* 12 — Bougie ------------------------------------------------- */
  Icons.raw.bougie = W(`
    <defs>
      <linearGradient id="c" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e7dac0"/><stop offset=".4" stop-color="#fff6e4"/><stop offset="1" stop-color="#d4c2a0"/>
      </linearGradient>
      <radialGradient id="f" cx=".5" cy=".7" r=".6">
        <stop offset="0" stop-color="#fff6c8"/><stop offset=".4" stop-color="#ffc83e"/><stop offset="1" stop-color="#f2862e"/>
      </radialGradient>
      <radialGradient id="h" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffd35f" stop-opacity=".6"/><stop offset="1" stop-color="#ffd35f" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle class="i-pulse" cx="50" cy="32" r="34" fill="url(#h)"/>
    <ellipse cx="50" cy="92" rx="30" ry="4" fill="#000" opacity=".18"/>
    <path d="M18 78 C22 66 40 60 50 66 C60 60 78 66 82 78 C74 90 26 90 18 78Z" fill="#17583f" stroke="#0f3d2c" stroke-width="1.6"/>
    <g fill="#d63a30"><circle cx="30" cy="76" r="3"/><circle cx="68" cy="78" r="3"/><circle cx="50" cy="74" r="3"/></g>
    <rect x="36" y="42" width="28" height="42" rx="4" fill="url(#c)" stroke="#c9b48c" stroke-width="1.6"/>
    <path d="M36 46 C42 56 46 46 52 54 C58 62 62 48 64 52 L64 42 L36 42Z" fill="#d63a30" opacity=".85"/>
    <path d="M50 42 L50 34" stroke="#3a2a1a" stroke-width="2.4" stroke-linecap="round"/>
    <g class="i-flicker">
      <path d="M50 10 C58 20 60 28 50 36 C40 28 42 20 50 10Z" fill="url(#f)"/>
      <path d="M50 22 C54 27 54 32 50 35 C46 32 46 27 50 22Z" fill="#fff6c8" opacity=".9"/>
    </g>
  `);

  /* 13 — Chocolat chaud ---------------------------------------- */
  Icons.raw.chocolat = W(`
    <defs>
      <linearGradient id="m" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e04a3f"/><stop offset="1" stop-color="#9a1f18"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="90" rx="36" ry="4.4" fill="#000" opacity=".18"/>
    <g fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7">
      <path class="i-steam" style="--d:0s" d="M38 24 C34 18 42 14 38 8"/>
      <path class="i-steam" style="--d:.9s" d="M50 22 C46 16 54 12 50 6"/>
      <path class="i-steam" style="--d:1.8s" d="M62 24 C58 18 66 14 62 8"/>
    </g>
    <path d="M72 46 C90 44 92 66 72 70" fill="none" stroke="#9a1f18" stroke-width="7" stroke-linecap="round"/>
    <path d="M22 40 L78 40 L72 78 C71 85 66 88 60 88 L40 88 C34 88 29 85 28 78Z" fill="url(#m)" stroke="#7a1812" stroke-width="2.4" stroke-linejoin="round"/>
    <ellipse cx="50" cy="40" rx="28" ry="6" fill="#3a2214" stroke="#2a180d" stroke-width="1.6"/>
    <path d="M24 38 C26 26 38 22 50 26 C62 22 74 26 76 38 C66 42 34 42 24 38Z" fill="#fff" stroke="#dfe8f7" stroke-width="1.6"/>
    <circle cx="36" cy="30" r="5" fill="#fff"/><circle cx="62" cy="30" r="5" fill="#fff"/>
    <circle cx="44" cy="27" r="5" fill="#ffd9e3" stroke="#f3bccb" stroke-width="1"/>
    <circle cx="56" cy="29" r="4.4" fill="#fff" stroke="#dfe8f7" stroke-width="1"/>
    <path d="M30 56 L34 56 M42 60 L46 60 M54 56 L58 56 M64 62 L68 62" stroke="#f8cd6e" stroke-width="3" stroke-linecap="round"/>
    <path d="M32 64 L42 64 M58 70 L68 70" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>
  `);

  /* 14 — Petit paquet ------------------------------------------ */
  Icons.raw.cadeau = W(`
    <defs>
      <linearGradient id="p" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2c5aa0"/><stop offset="1" stop-color="#16315e"/>
      </linearGradient>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="92" rx="34" ry="4" fill="#000" opacity=".18"/>
    <g class="i-bob">
      <rect x="16" y="44" width="68" height="46" rx="4" fill="url(#p)" stroke="#102447" stroke-width="2.4"/>
      <rect x="12" y="34" width="76" height="16" rx="4" fill="#3a6cb8" stroke="#102447" stroke-width="2.4"/>
      <rect x="44" y="34" width="12" height="56" fill="url(#g)"/>
      <rect x="44" y="34" width="12" height="16" fill="#e0953a" opacity=".5"/>
      <g fill="#fff" opacity=".55">
        <circle cx="26" cy="60" r="2"/><circle cx="34" cy="74" r="2"/><circle cx="72" cy="58" r="2"/><circle cx="66" cy="78" r="2"/>
      </g>
      <path d="M50 34 C36 20 22 22 26 30 C30 36 44 36 50 34Z" fill="url(#g)" stroke="#c07a28" stroke-width="1.8"/>
      <path d="M50 34 C64 20 78 22 74 30 C70 36 56 36 50 34Z" fill="url(#g)" stroke="#c07a28" stroke-width="1.8"/>
      <circle cx="50" cy="34" r="5.4" fill="#f8cd6e" stroke="#c07a28" stroke-width="1.8"/>
    </g>
    <path class="i-twinkle" style="--d:.2s" d="M14 22 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fff"/>
    <path class="i-twinkle" style="--d:1.2s" d="M86 18 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fde3a1"/>
  `);

  /* 15 — Pomme de pin ------------------------------------------ */
  (function () {
    let scales = '';
    const rows = [[50, 24, 3], [50, 36, 4], [50, 48, 5], [50, 60, 4], [50, 72, 3]];
    rows.forEach(function (r, ri) {
      const n = r[2];
      const w = 14;
      for (let k = 0; k < n; k++) {
        const x = r[0] - ((n - 1) * w) / 2 + k * w;
        const tone = (ri + k) % 2 ? '#a06a38' : '#8a5628';
        scales += '<path d="M' + (x - 8) + ' ' + (r[1] - 6) + ' Q' + x + ' ' + (r[1] - 10) + ' ' + (x + 8) + ' ' + (r[1] - 6) +
          ' L' + (x + 7) + ' ' + (r[1] + 8) + ' Q' + x + ' ' + (r[1] + 14) + ' ' + (x - 7) + ' ' + (r[1] + 8) + 'Z" fill="' + tone + '" stroke="#5a3a1c" stroke-width="1.4"/>' +
          '<path d="M' + (x - 5) + ' ' + (r[1] - 4) + ' Q' + x + ' ' + (r[1] - 7) + ' ' + (x + 5) + ' ' + (r[1] - 4) + '" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>';
      }
    });
    Icons.raw.pomme = W(`
      <g class="i-swing" style="transform-origin:50px 8px">
        <path d="M50 8 L50 20" stroke="#5a3a1c" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 10 C36 4 24 8 20 16 C32 18 44 16 50 10Z" fill="#1f7352" stroke="#0f3d2c" stroke-width="1.4"/>
        <path d="M50 10 C64 4 76 8 80 16 C68 18 56 16 50 10Z" fill="#17583f" stroke="#0f3d2c" stroke-width="1.4"/>
        <path d="M50 18 C30 20 22 44 28 66 C32 82 42 92 50 94 C58 92 68 82 72 66 C78 44 70 20 50 18Z" fill="#7a4a20" stroke="#5a3a1c" stroke-width="2"/>
        ${scales}
        <path d="M30 44 C28 58 32 72 40 84" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>
        <path d="M32 24 C40 18 60 18 68 24 C62 28 38 28 32 24Z" fill="#fff" opacity=".92"/>
        <circle cx="42" cy="22" r="3" fill="#fff"/><circle cx="58" cy="22" r="3" fill="#fff"/>
      </g>
      <circle class="i-twinkle" style="--d:.2s" cx="14" cy="34" r="2" fill="#fff"/>
      <circle class="i-twinkle" style="--d:1.2s" cx="88" cy="58" r="2.2" fill="#fff"/>
    `);
  })();

  /* 16 — Luge --------------------------------------------------- */
  Icons.raw.luge = W(`
    <defs>
      <linearGradient id="w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b8814f"/><stop offset="1" stop-color="#7a4a20"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="90" rx="40" ry="4" fill="#000" opacity=".15"/>
    <g class="i-bob">
      <path d="M8 74 C8 64 20 62 24 70 L82 70 C92 70 94 60 88 56" fill="none" stroke="#9aa6bd" stroke-width="5" stroke-linecap="round"/>
      <path d="M14 82 C10 82 8 78 10 76 L84 76 C92 76 96 68 90 62" fill="none" stroke="#c4ced9" stroke-width="3" stroke-linecap="round"/>
      <rect x="20" y="52" width="4.4" height="24" fill="#6a3f1a"/>
      <rect x="46" y="52" width="4.4" height="24" fill="#6a3f1a"/>
      <rect x="72" y="52" width="4.4" height="24" fill="#6a3f1a"/>
      <rect x="14" y="44" width="72" height="12" rx="3" fill="url(#w)" stroke="#5a3a1c" stroke-width="2"/>
      <path d="M20 48 L80 48 M20 52 L80 52" stroke="#5a3a1c" stroke-width="1" opacity=".6"/>
      <path d="M86 50 Q94 44 90 34" fill="none" stroke="#d63a30" stroke-width="3" stroke-linecap="round"/>
      <g class="i-wave" style="transform-origin:44px 42px">
        <circle cx="42" cy="22" r="7" fill="#f0c9a0" stroke="#a8764a" stroke-width="1.4"/>
        <path d="M34 20 C34 10 52 10 50 20 Z" fill="#d63a30"/>
        <circle cx="42" cy="10" r="3.4" fill="#fff"/>
        <path d="M34 32 L52 32 L56 44 L30 44Z" fill="#1f7352" stroke="#0f3d2c" stroke-width="1.4"/>
        <path d="M34 28 L52 28 L52 33 L34 33Z" fill="#c9302a"/>
        <path d="M50 38 L62 30" stroke="#1f7352" stroke-width="5" stroke-linecap="round"/>
        <circle cx="64" cy="29" r="3.6" fill="#d63a30"/>
      </g>
    </g>
    <path class="i-twinkle" style="--d:.4s" d="M14 28 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fff"/>
  `);
})();
