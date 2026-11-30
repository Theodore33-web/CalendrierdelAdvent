/* ==========================================================
   ICÔNES 1/4 — jours 1 à 8 (SVG dessinés à la main, animés en CSS)
   Chaque icône : viewBox 100×100, dégradés à ids uniques
   (Icons.render() ajoute un suffixe pour éviter les collisions).
   ========================================================== */
(function () {
  'use strict';

  const Icons = window.Icons = window.Icons || {};
  Icons.raw = Icons.raw || {};
  let uid = 0;

  /** Enveloppe SVG commune */
  Icons.wrap = function (inner) {
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">' + inner + '</svg>';
  };

  /** Retourne le SVG d'une icône avec des ids uniques */
  Icons.render = function (key) {
    const src = Icons.raw[key] || Icons.raw.etoile;
    const n = ++uid;
    return src
      .replace(/id="([\w-]+)"/g, 'id="$1-' + n + '"')
      .replace(/url\(#([\w-]+)\)/g, 'url(#$1-' + n + ')');
  };

  const W = Icons.wrap;

  /* 1 — Étoile ------------------------------------------------ */
  Icons.raw.etoile = W(`
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset=".55" stop-color="#f8cd6e"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
      <radialGradient id="h" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#fde3a1" stop-opacity=".7"/><stop offset="1" stop-color="#fde3a1" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle class="i-pulse" cx="50" cy="52" r="46" fill="url(#h)"/>
    <g class="i-float">
      <path d="M50 16 L58.8 39.9 L84.2 40.9 L64.3 56.6 L71.2 81.1 L50 67 L28.8 81.1 L35.7 56.6 L15.8 40.9 L41.2 39.9 Z"
            fill="url(#g)" stroke="#e0953a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 16 L50 67 L28.8 81.1 L35.7 56.6 L15.8 40.9 L41.2 39.9 Z" fill="#d98a2f" opacity=".28"/>
      <path d="M50 24 L55 40 L50 44 L45 40 Z" fill="#fff" opacity=".45"/>
    </g>
    <path class="i-twinkle" style="--d:.2s" d="M14 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#fff"/>
    <path class="i-twinkle" style="--d:1s" d="M84 18 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
    <path class="i-twinkle" style="--d:1.6s" d="M80 82 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fff"/>
  `);

  /* 2 — Bonnet de Père Noël ------------------------------------ */
  Icons.raw.bonnet = W(`
    <defs>
      <linearGradient id="r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f0705f"/><stop offset=".5" stop-color="#d63a30"/><stop offset="1" stop-color="#a51f19"/>
      </linearGradient>
      <linearGradient id="w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe8f7"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="90" rx="34" ry="4" fill="#000" opacity=".18"/>
    <g class="i-bob">
      <path d="M18 72 C20 44 36 22 60 17 C72 15 78 21 76 29 C72 43 78 58 84 72 Z" fill="url(#r)" stroke="#8f1a15" stroke-width="2" stroke-linejoin="round"/>
      <path d="M30 70 C32 50 40 34 54 24" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>
      <rect x="12" y="66" width="80" height="20" rx="10" fill="url(#w)" stroke="#c9d6ec" stroke-width="2"/>
      <circle cx="26" cy="76" r="1.8" fill="#c9d6ec"/><circle cx="46" cy="78" r="1.8" fill="#c9d6ec"/><circle cx="66" cy="76" r="1.8" fill="#c9d6ec"/><circle cx="80" cy="78" r="1.8" fill="#c9d6ec"/>
      <g class="i-swing" style="transform-origin:76px 20px">
        <circle cx="77" cy="20" r="10" fill="url(#w)" stroke="#c9d6ec" stroke-width="2"/>
        <circle cx="74" cy="17" r="3" fill="#fff"/>
      </g>
    </g>
  `);

  /* 3 — Boule de Noël ------------------------------------------ */
  Icons.raw.boule = W(`
    <defs>
      <radialGradient id="b" cx=".35" cy=".3" r=".85">
        <stop offset="0" stop-color="#ff9a86"/><stop offset=".45" stop-color="#d63a30"/><stop offset="1" stop-color="#8f1a15"/>
      </radialGradient>
      <linearGradient id="c" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
    </defs>
    <g class="i-swing" style="transform-origin:50px 6px">
      <path d="M50 6 L50 20" stroke="#e0953a" stroke-width="2"/>
      <circle cx="50" cy="20" r="3.4" fill="none" stroke="url(#c)" stroke-width="2.4"/>
      <rect x="41" y="23" width="18" height="11" rx="3" fill="url(#c)" stroke="#c07a28" stroke-width="1.5"/>
      <circle cx="50" cy="62" r="29" fill="url(#b)" stroke="#8f1a15" stroke-width="2"/>
      <path d="M22 66 Q50 82 78 66" fill="none" stroke="#f8cd6e" stroke-width="3.4" stroke-linecap="round"/>
      <g fill="#f8cd6e">
        <circle cx="32" cy="72" r="2.4"/><circle cx="42" cy="77" r="2.4"/><circle cx="50" cy="78.5" r="2.4"/><circle cx="58" cy="77" r="2.4"/><circle cx="68" cy="72" r="2.4"/>
      </g>
      <path d="M26 52 Q50 36 74 52" fill="none" stroke="#f8cd6e" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 7"/>
      <ellipse cx="38" cy="48" rx="7" ry="12" transform="rotate(25 38 48)" fill="#fff" opacity=".5"/>
      <circle cx="35" cy="40" r="2.6" fill="#fff" opacity=".9"/>
    </g>
  `);

  /* 4 — Bonhomme de neige -------------------------------------- */
  Icons.raw.bonhomme = W(`
    <defs>
      <radialGradient id="s" cx=".35" cy=".3" r=".9">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e7eefb"/><stop offset="1" stop-color="#bccbe6"/>
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="94" rx="30" ry="4" fill="#000" opacity=".15"/>
    <g class="i-bob">
      <path d="M36 52 L16 38" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>
      <path d="M22 42 L16 46 M22 42 L20 35" stroke="#6b4423" stroke-width="2" stroke-linecap="round"/>
      <path d="M64 52 L84 40" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>
      <path d="M78 43 L84 48 M78 43 L80 36" stroke="#6b4423" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="76" r="22" fill="url(#s)" stroke="#b3c3df" stroke-width="1.6"/>
      <circle cx="50" cy="51" r="17" fill="url(#s)" stroke="#b3c3df" stroke-width="1.6"/>
      <circle cx="50" cy="29" r="13" fill="url(#s)" stroke="#b3c3df" stroke-width="1.6"/>
      <rect x="38" y="6" width="24" height="12" rx="2" fill="#1b2638"/>
      <rect x="33" y="16" width="34" height="4" rx="2" fill="#0f1826"/>
      <rect x="38" y="13" width="24" height="3.4" fill="#c9302a"/>
      <g class="i-blink"><circle cx="45" cy="27" r="1.8" fill="#1b2638"/><circle cx="55" cy="27" r="1.8" fill="#1b2638"/></g>
      <path d="M50 30 L63 33 L50 34 Z" fill="#f2862e"/>
      <path d="M44 35 Q50 39 56 35" fill="none" stroke="#1b2638" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M35 41 Q50 49 65 41 L65 47 Q50 55 35 47 Z" fill="#c9302a"/>
      <path d="M58 46 L62 62 L69 60 L65 46 Z" fill="#a51f19"/>
      <g fill="#1b2638"><circle cx="50" cy="58" r="1.8"/><circle cx="50" cy="66" r="1.8"/><circle cx="50" cy="75" r="1.8"/></g>
    </g>
  `);

  /* 5 — Sucre d'orge ------------------------------------------- */
  Icons.raw.sucre = W(`
    <defs>
      <linearGradient id="w" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8eef9"/>
      </linearGradient>
    </defs>
    <g class="i-bob">
      <path d="M62 90 L62 40 C62 16 34 14 32 38" fill="none" stroke="#b3c3df" stroke-width="18" stroke-linecap="round"/>
      <path d="M62 90 L62 40 C62 16 34 14 32 38" fill="none" stroke="url(#w)" stroke-width="15" stroke-linecap="round"/>
      <path d="M62 88 L62 40 C62 16 34 14 32 38" fill="none" stroke="#d63a30" stroke-width="15" stroke-dasharray="7 11" stroke-dashoffset="-3"/>
      <path d="M56 86 L56 40 C56 22 40 20 38 36" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M62 66 C50 62 44 70 34 66 C44 58 52 60 62 66 Z" fill="#1f7352" transform="translate(6 -6)"/>
      <g transform="translate(62 62)">
        <path d="M0 0 C-14 -12 -22 -4 -22 4 C-22 12 -8 8 0 0 Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.4"/>
        <path d="M0 0 C14 -12 22 -4 22 4 C22 12 8 8 0 0 Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="4.4" fill="#f0705f" stroke="#8f1a15" stroke-width="1.2"/>
        <path d="M-2 4 L-8 16 L-2 13 Z M2 4 L8 16 L2 13 Z" fill="#b3261e"/>
      </g>
    </g>
  `);

  /* 6 — Cloche ------------------------------------------------- */
  Icons.raw.cloche = W(`
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e0953a"/><stop offset=".35" stop-color="#fff0b8"/><stop offset=".7" stop-color="#f8cd6e"/><stop offset="1" stop-color="#c07a28"/>
      </linearGradient>
    </defs>
    <g class="i-swing" style="transform-origin:50px 14px">
      <circle cx="50" cy="14" r="5" fill="none" stroke="#e0953a" stroke-width="3"/>
      <path d="M28 72 C28 52 30 30 50 24 C70 30 72 52 72 72 L82 80 L18 80 Z" fill="url(#g)" stroke="#c07a28" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M36 70 C36 54 38 40 48 32" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="18" y="78" width="64" height="5" rx="2.5" fill="#d98a2f"/>
      <g class="i-wave" style="transform-origin:50px 80px"><circle cx="50" cy="88" r="6.4" fill="#e0953a" stroke="#c07a28" stroke-width="1.6"/></g>
      <g transform="translate(50 26)">
        <path d="M0 0 C-12 -10 -20 -3 -19 4 C-18 11 -6 8 0 0 Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.3"/>
        <path d="M0 0 C12 -10 20 -3 19 4 C18 11 6 8 0 0 Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.3"/>
        <circle r="4" fill="#f0705f" stroke="#8f1a15" stroke-width="1.1"/>
      </g>
    </g>
    <path class="i-twinkle" style="--d:.4s" d="M14 40 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fff"/>
    <path class="i-twinkle" style="--d:1.2s" d="M86 34 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fde3a1"/>
  `);

  /* 7 — Bonhomme en pain d'épices ------------------------------ */
  Icons.raw.painepice = W(`
    <defs>
      <linearGradient id="d" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d89a58"/><stop offset="1" stop-color="#9a5f2c"/>
      </linearGradient>
    </defs>
    <g class="i-bob">
      <path d="M50 34 C40 34 34 36 28 40 L14 36 C8 35 5 42 9 47 L28 58 C28 64 24 72 20 82 C17 88 24 93 30 90 L50 78 L70 90 C76 93 83 88 80 82 C76 72 72 64 72 58 L91 47 C95 42 92 35 86 36 L72 40 C66 36 60 34 50 34 Z"
            fill="url(#d)" stroke="#7a4a20" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="50" cy="24" r="14" fill="url(#d)" stroke="#7a4a20" stroke-width="2"/>
      <path d="M13 40 Q17 44 22 42 M78 42 Q83 44 87 40" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 5"/>
      <path d="M26 84 Q30 82 34 84 M66 84 Q70 82 74 84" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 5"/>
      <g class="i-blink"><circle cx="44" cy="22" r="2.2" fill="#fff"/><circle cx="56" cy="22" r="2.2" fill="#fff"/></g>
      <path d="M43 29 Q50 35 57 29" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="40" cy="28" r="2.4" fill="#f0705f" opacity=".7"/><circle cx="60" cy="28" r="2.4" fill="#f0705f" opacity=".7"/>
      <circle cx="50" cy="48" r="3.6" fill="#d63a30" stroke="#8f1a15" stroke-width="1"/>
      <circle cx="50" cy="60" r="3.6" fill="#1f7352" stroke="#0f3d2c" stroke-width="1"/>
      <circle cx="50" cy="72" r="3.6" fill="#d63a30" stroke="#8f1a15" stroke-width="1"/>
      <path d="M40 36 Q50 42 60 36" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  `);

  /* 8 — Flocon -------------------------------------------------- */
  (function () {
    function arm(angle) {
      return '<g transform="rotate(' + angle + ' 50 50)">' +
        '<line x1="50" y1="50" x2="50" y2="10"/>' +
        '<line x1="50" y1="30" x2="40" y2="20"/><line x1="50" y1="30" x2="60" y2="20"/>' +
        '<line x1="50" y1="41" x2="43" y2="34"/><line x1="50" y1="41" x2="57" y2="34"/>' +
        '<circle cx="50" cy="10" r="2.4" fill="#e8f3ff" stroke="none"/>' +
        '</g>';
    }
    let arms = '';
    for (let k = 0; k < 6; k++) arms += arm(k * 60);
    Icons.raw.flocon = W(`
      <defs>
        <radialGradient id="h" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#bcdcff" stop-opacity=".55"/><stop offset="1" stop-color="#bcdcff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="f" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#a9cdf5"/>
        </linearGradient>
      </defs>
      <circle class="i-pulse" cx="50" cy="50" r="46" fill="url(#h)"/>
      <g class="i-spin">
        <g stroke="url(#f)" stroke-width="3.6" stroke-linecap="round" fill="none">${arms}</g>
        <polygon points="50,40 58.7,45 58.7,55 50,60 41.3,55 41.3,45" fill="#e8f3ff" stroke="#a9cdf5" stroke-width="1.6"/>
      </g>
      <circle class="i-twinkle" style="--d:.3s" cx="14" cy="20" r="2" fill="#fff"/>
      <circle class="i-twinkle" style="--d:1.1s" cx="88" cy="78" r="2.4" fill="#fff"/>
      <circle class="i-twinkle" style="--d:1.7s" cx="84" cy="16" r="1.6" fill="#cfe6ff"/>
    `);
  })();
})();
