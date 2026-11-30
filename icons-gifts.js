/* ==========================================================
   ICÔNES 4/4 — cadeaux du sapin + feu d'artifice (bouton d'accueil)
   ========================================================== */
(function () {
  'use strict';

  const Icons = window.Icons;
  const W = Icons.wrap;

  /* Casse-noisette */
  Icons.raw.cassenoisette = W(`
    <defs>
      <linearGradient id="r" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#a51f19"/><stop offset=".5" stop-color="#e04a3f"/><stop offset="1" stop-color="#a51f19"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="94" rx="24" ry="3.6" fill="#000" opacity=".18"/>
    <g class="i-bob">
      <rect x="32" y="84" width="36" height="8" rx="2" fill="#5a3a1c"/>
      <rect x="34" y="52" width="32" height="34" rx="3" fill="url(#r)" stroke="#6e1410" stroke-width="2"/>
      <rect x="34" y="62" width="32" height="5" fill="#1b2638"/><rect x="46" y="62" width="8" height="5" fill="#f8cd6e"/>
      <g fill="#f8cd6e"><circle cx="42" cy="74" r="1.8"/><circle cx="50" cy="74" r="1.8"/><circle cx="58" cy="74" r="1.8"/></g>
      <rect x="24" y="54" width="9" height="26" rx="4" fill="#f0c9a0" stroke="#a8764a" stroke-width="1.4"/>
      <rect x="67" y="54" width="9" height="26" rx="4" fill="#f0c9a0" stroke="#a8764a" stroke-width="1.4"/>
      <rect x="36" y="30" width="28" height="24" rx="4" fill="#f0c9a0" stroke="#a8764a" stroke-width="1.6"/>
      <path d="M36 52 L64 52 L62 60 L38 60Z" fill="#fff" stroke="#c9d6ec" stroke-width="1.4"/>
      <rect x="38" y="52" width="24" height="3" fill="#2a1a0c"/>
      <g class="i-blink"><circle cx="44" cy="40" r="2.2" fill="#2a1a0c"/><circle cx="56" cy="40" r="2.2" fill="#2a1a0c"/></g>
      <path d="M34 22 L66 22 L62 8 L38 8Z" fill="#1b2638" stroke="#0a111d" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="34" y="22" width="32" height="8" rx="2" fill="#c9302a"/>
      <path d="M50 2 l2.4 4.4 4.6.4 -3.4 3 1 4.6 -4.6 -2.6 -4.6 2.6 1 -4.6 -3.4 -3 4.6 -.4z" fill="#f8cd6e" transform="translate(0 -1) scale(.9) translate(5 2)"/>
    </g>
  `);

  /* Ourson */
  Icons.raw.ours = W(`
    <defs>
      <radialGradient id="f" cx=".4" cy=".3" r=".9">
        <stop offset="0" stop-color="#d9a066"/><stop offset="1" stop-color="#9a6130"/>
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="94" rx="30" ry="3.6" fill="#000" opacity=".18"/>
    <g class="i-bob">
      <circle cx="26" cy="22" r="11" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.8"/><circle cx="26" cy="22" r="5.4" fill="#e7c9a3"/>
      <circle cx="74" cy="22" r="11" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.8"/><circle cx="74" cy="22" r="5.4" fill="#e7c9a3"/>
      <ellipse cx="50" cy="72" rx="26" ry="22" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.8"/>
      <ellipse cx="50" cy="76" rx="14" ry="14" fill="#e7c9a3"/>
      <circle cx="24" cy="64" r="8" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.6"/><circle cx="76" cy="64" r="8" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.6"/>
      <circle cx="34" cy="90" r="8" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.6"/><circle cx="66" cy="90" r="8" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.6"/>
      <circle cx="50" cy="38" r="25" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.8"/>
      <ellipse cx="50" cy="46" rx="12" ry="9" fill="#e7c9a3"/>
      <g class="i-blink"><circle cx="40" cy="34" r="2.8" fill="#2a1a0c"/><circle cx="60" cy="34" r="2.8" fill="#2a1a0c"/></g>
      <ellipse cx="50" cy="42" rx="4.4" ry="3.2" fill="#2a1a0c"/>
      <path d="M44 48 Q50 54 56 48" fill="none" stroke="#2a1a0c" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="34" cy="44" r="3" fill="#f0705f" opacity=".5"/><circle cx="66" cy="44" r="3" fill="#f0705f" opacity=".5"/>
      <path d="M30 60 Q50 70 70 60 L70 66 Q50 76 30 66Z" fill="#c9302a"/>
      <path d="M58 66 L62 78 L68 76 L64 64Z" fill="#a51f19"/>
    </g>
  `);

  /* Gui */
  Icons.raw.gui = W(`
    <g class="i-swing" style="transform-origin:50px 6px">
      <path d="M50 6 L50 40" stroke="#6a3f1a" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 40 C36 36 18 42 12 56 C28 60 44 54 50 40Z" fill="#7bc28a" stroke="#2a6e44" stroke-width="2"/>
      <path d="M50 40 C64 36 82 42 88 56 C72 60 56 54 50 40Z" fill="#8fd09c" stroke="#2a6e44" stroke-width="2"/>
      <path d="M50 40 C40 54 34 70 40 82 C52 78 56 56 50 40Z" fill="#7bc28a" stroke="#2a6e44" stroke-width="2"/>
      <path d="M50 40 C60 54 66 70 60 82 C48 78 44 56 50 40Z" fill="#8fd09c" stroke="#2a6e44" stroke-width="2"/>
      <path d="M50 40 L22 54 M50 40 L78 54 M50 40 L42 76 M50 40 L58 76" stroke="#2a6e44" stroke-width="1.2" opacity=".55"/>
      <g class="i-pulse"><circle cx="44" cy="50" r="6.4" fill="#fffbe8" stroke="#d9cfa4" stroke-width="1.4"/><circle cx="42" cy="48" r="1.8" fill="#fff"/></g>
      <g class="i-pulse" style="--d:.5s"><circle cx="57" cy="52" r="6.4" fill="#fffbe8" stroke="#d9cfa4" stroke-width="1.4"/><circle cx="55" cy="50" r="1.8" fill="#fff"/></g>
      <g class="i-pulse" style="--d:1s"><circle cx="50" cy="62" r="6.4" fill="#fffbe8" stroke="#d9cfa4" stroke-width="1.4"/><circle cx="48" cy="60" r="1.8" fill="#fff"/></g>
      <g transform="translate(50 8)">
        <path d="M0 0 C-10 -6 -18 -1 -16 4 C-14 9 -5 7 0 0Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.2"/>
        <path d="M0 0 C10 -6 18 -1 16 4 C14 9 5 7 0 0Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.2"/>
        <circle r="3.4" fill="#f0705f"/>
      </g>
    </g>
  `);

  /* Biscuit étoilé */
  Icons.raw.biscuit = W(`
    <defs>
      <linearGradient id="d" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f0c27a"/><stop offset="1" stop-color="#c78a3e"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="90" rx="34" ry="4" fill="#000" opacity=".16"/>
    <g class="i-float">
      <path d="M50 8 L61 34 L90 36 L68 55 L75 84 L50 69 L25 84 L32 55 L10 36 L39 34Z" fill="url(#d)" stroke="#a06a2a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M50 18 L58 38 L80 40 L63 54 L68 76 L50 64 L32 76 L37 54 L20 40 L42 38Z" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="3 5" stroke-linecap="round" opacity=".9"/>
      <g fill="#d63a30"><circle cx="50" cy="44" r="3.6"/></g>
      <g fill="#1f7352"><circle cx="38" cy="52" r="2.6"/><circle cx="62" cy="52" r="2.6"/><circle cx="50" cy="60" r="2.6"/></g>
      <g fill="#fff" opacity=".9"><circle cx="30" cy="40" r="1.6"/><circle cx="70" cy="40" r="1.6"/><circle cx="42" cy="72" r="1.6"/><circle cx="58" cy="72" r="1.6"/></g>
    </g>
    <path class="i-twinkle" style="--d:.2s" d="M86 12 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
  `);

  /* Petit train */
  Icons.raw.train = W(`
    <defs>
      <linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3a6cb8"/><stop offset="1" stop-color="#16315e"/>
      </linearGradient>
    </defs>
    <path d="M4 86 L96 86" stroke="#7a4a20" stroke-width="3" stroke-linecap="round"/>
    <path d="M10 90 L10 82 M30 90 L30 82 M50 90 L50 82 M70 90 L70 82 M90 90 L90 82" stroke="#5a3a1c" stroke-width="2.4"/>
    <g class="i-bob">
      <g class="i-steam" style="--d:0s"><circle cx="26" cy="12" r="6" fill="#fff" opacity=".7"/></g>
      <g class="i-steam" style="--d:1s"><circle cx="30" cy="8" r="4.6" fill="#fff" opacity=".6"/></g>
      <rect x="18" y="20" width="14" height="18" rx="2" fill="#c9302a" stroke="#6e1410" stroke-width="1.8"/>
      <rect x="14" y="16" width="22" height="6" rx="2" fill="#a51f19"/>
      <rect x="14" y="38" width="46" height="30" rx="5" fill="url(#b)" stroke="#102447" stroke-width="2.2"/>
      <rect x="40" y="26" width="30" height="42" rx="4" fill="#c9302a" stroke="#6e1410" stroke-width="2.2"/>
      <rect x="46" y="32" width="18" height="14" rx="2" fill="#ffe9ad" stroke="#6e1410" stroke-width="1.6"/>
      <rect x="36" y="22" width="38" height="6" rx="2" fill="#a51f19"/>
      <rect x="72" y="44" width="22" height="24" rx="3" fill="#1f7352" stroke="#0f3d2c" stroke-width="2"/>
      <rect x="76" y="34" width="14" height="12" rx="2" fill="#f8cd6e" stroke="#c07a28" stroke-width="1.6"/>
      <rect x="62" y="56" width="10" height="4" fill="#5a3a1c"/>
      <g stroke="#2a1a0c" stroke-width="2.4">
        <circle cx="24" cy="72" r="9" fill="#f8cd6e"/><circle cx="48" cy="74" r="7" fill="#f8cd6e"/><circle cx="62" cy="74" r="7" fill="#f8cd6e"/><circle cx="82" cy="74" r="7" fill="#f8cd6e"/>
      </g>
      <g class="i-spin" style="transform-origin:24px 72px"><path d="M24 64 L24 80 M16 72 L32 72" stroke="#2a1a0c" stroke-width="1.8"/></g>
    </g>
  `);

  /* Pingouin à écharpe */
  Icons.raw.pingouin = W(`
    <ellipse cx="50" cy="94" rx="26" ry="3.6" fill="#000" opacity=".16"/>
    <g class="i-bob">
      <path d="M20 58 C10 66 12 78 22 76 Z" fill="#1b2638"/><path d="M80 58 C90 66 88 78 78 76 Z" fill="#1b2638"/>
      <ellipse cx="50" cy="62" rx="28" ry="32" fill="#1b2638"/>
      <ellipse cx="50" cy="68" rx="18" ry="24" fill="#fff"/>
      <ellipse cx="38" cy="92" rx="9" ry="3.8" fill="#f2862e" stroke="#c76a1c" stroke-width="1.2"/><ellipse cx="62" cy="92" rx="9" ry="3.8" fill="#f2862e" stroke="#c76a1c" stroke-width="1.2"/>
      <circle cx="50" cy="34" r="20" fill="#1b2638"/>
      <ellipse cx="50" cy="38" rx="14" ry="12" fill="#fff"/>
      <g class="i-blink"><circle cx="43" cy="34" r="3.4" fill="#fff"/><circle cx="57" cy="34" r="3.4" fill="#fff"/><circle cx="43.6" cy="34.4" r="1.8" fill="#1b2638"/><circle cx="57.6" cy="34.4" r="1.8" fill="#1b2638"/></g>
      <path d="M44 41 L50 48 L56 41 Q50 38 44 41Z" fill="#f2862e" stroke="#c76a1c" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="38" cy="42" r="2.6" fill="#f0705f" opacity=".55"/><circle cx="62" cy="42" r="2.6" fill="#f0705f" opacity=".55"/>
      <path d="M28 52 Q50 64 72 52 L72 60 Q50 72 28 60Z" fill="#c9302a"/>
      <path d="M28 52 Q50 64 72 52" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="4 4"/>
      <path d="M62 62 L66 82 L74 80 L70 60Z" fill="#a51f19"/>
      <path d="M32 16 C32 8 46 6 52 12 C58 6 68 10 68 18 C58 14 40 14 32 16Z" fill="#c9302a"/>
      <circle cx="50" cy="6" r="4" fill="#fff"/>
    </g>
  `);

  /* Lanterne dorée */
  Icons.raw.lanterne = W(`
    <defs>
      <radialGradient id="h" cx=".5" cy=".6" r=".5">
        <stop offset="0" stop-color="#ffd35f" stop-opacity=".75"/><stop offset="1" stop-color="#ffd35f" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
    </defs>
    <circle class="i-pulse" cx="50" cy="58" r="42" fill="url(#h)"/>
    <g class="i-swing" style="transform-origin:50px 6px">
      <path d="M36 22 C36 6 64 6 64 22" fill="none" stroke="#c07a28" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M32 24 L68 24 L62 32 L38 32Z" fill="url(#g)" stroke="#a8691c" stroke-width="2" stroke-linejoin="round"/>
      <path d="M38 32 L62 32 L66 76 L34 76Z" fill="#ffe9ad" fill-opacity=".35" stroke="#a8691c" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 32 L42 76 M56 32 L58 76" stroke="#a8691c" stroke-width="1.6"/>
      <rect x="30" y="76" width="40" height="8" rx="3" fill="url(#g)" stroke="#a8691c" stroke-width="2"/>
      <rect x="45" y="58" width="10" height="18" rx="2" fill="#fff6e4" stroke="#c9b48c" stroke-width="1.4"/>
      <g class="i-flicker"><path d="M50 40 C56 48 58 54 50 60 C42 54 44 48 50 40Z" fill="#ffc83e"/><path d="M50 49 C53 53 53 56 50 59 C47 56 47 53 50 49Z" fill="#fff6c8"/></g>
      <path d="M40 38 L40 68" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  `);

  /* Ange gardien */
  Icons.raw.ange = W(`
    <defs>
      <linearGradient id="w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dbe6f8"/>
      </linearGradient>
      <radialGradient id="h" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#fde3a1" stop-opacity=".55"/><stop offset="1" stop-color="#fde3a1" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle class="i-pulse" cx="50" cy="48" r="46" fill="url(#h)"/>
    <g class="i-float">
      <g class="i-wave" style="transform-origin:46px 58px">
        <path d="M46 58 C28 30 8 36 6 54 C8 66 24 66 34 62 C26 72 36 80 46 72Z" fill="url(#w)" stroke="#b8c9e6" stroke-width="2"/>
        <path d="M40 58 C28 44 18 44 14 52 M38 64 C28 58 20 58 16 62" fill="none" stroke="#b8c9e6" stroke-width="1.6"/>
      </g>
      <g class="i-wave" style="transform-origin:54px 58px;animation-delay:.2s">
        <path d="M54 58 C72 30 92 36 94 54 C92 66 76 66 66 62 C74 72 64 80 54 72Z" fill="url(#w)" stroke="#b8c9e6" stroke-width="2"/>
        <path d="M60 58 C72 44 82 44 86 52 M62 64 C72 58 80 58 84 62" fill="none" stroke="#b8c9e6" stroke-width="1.6"/>
      </g>
      <path d="M36 92 L40 60 C40 54 60 54 60 60 L64 92Z" fill="url(#w)" stroke="#b8c9e6" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 66 L44 90 M56 66 L56 90" stroke="#b8c9e6" stroke-width="1.4"/>
      <circle cx="50" cy="42" r="14" fill="#f4d3b0" stroke="#c99a70" stroke-width="1.6"/>
      <path d="M36 38 C36 26 64 26 64 38 C58 32 42 32 36 38Z" fill="#f8cd6e"/>
      <g class="i-blink"><path d="M43 43 Q45 45 47 43 M53 43 Q55 45 57 43" fill="none" stroke="#6a3f1a" stroke-width="1.6" stroke-linecap="round"/></g>
      <path d="M46 49 Q50 52 54 49" fill="none" stroke="#c9302a" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="40" cy="47" r="2.6" fill="#f0705f" opacity=".5"/><circle cx="60" cy="47" r="2.6" fill="#f0705f" opacity=".5"/>
      <ellipse class="i-pulse" cx="50" cy="22" rx="14" ry="4.4" fill="none" stroke="#f8cd6e" stroke-width="3"/>
    </g>
  `);

  /* Feu d'artifice (bouton rond de l'accueil) */
  (function () {
    function burst(cx, cy, r, n, color, delay) {
      let s = '<g class="i-pulse" style="--d:' + delay + 's">';
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n;
        const x1 = cx + Math.cos(a) * r * .38, y1 = cy + Math.sin(a) * r * .38;
        const x2 = cx + Math.cos(a) * r, y2 = cy + Math.sin(a) * r;
        s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>';
        s += '<circle cx="' + (cx + Math.cos(a) * (r + 5)).toFixed(1) + '" cy="' + (cy + Math.sin(a) * (r + 5)).toFixed(1) + '" r="1.8" fill="' + color + '"/>';
      }
      return s + '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#fff"/></g>';
    }
    Icons.raw.feu = W(
      burst(50, 40, 24, 10, '#f8cd6e', 0) +
      burst(22, 66, 14, 8, '#f0705f', .5) +
      burst(80, 62, 16, 8, '#6aa8ff', 1) +
      '<path d="M50 96 L50 72" stroke="#fde3a1" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round" opacity=".7"/>'
    );
  })();
})();
