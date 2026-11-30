/* ==========================================================
   ICÔNES 3/4 — jours 17 à 24
   ========================================================== */
(function () {
  'use strict';

  const Icons = window.Icons;
  const W = Icons.wrap;

  /* 17 — Moufles ------------------------------------------------ */
  Icons.raw.moufles = W(`
    <defs>
      <linearGradient id="r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f0705f"/><stop offset="1" stop-color="#a51f19"/>
      </linearGradient>
    </defs>
    <path d="M30 6 C30 20 44 24 50 34 M70 6 C70 20 56 24 50 34" fill="none" stroke="#e7dac0" stroke-width="2.4" stroke-dasharray="3 3"/>
    <g class="i-wave" style="transform-origin:28px 90px">
      <path d="M14 52 C12 36 16 24 26 24 C34 24 36 34 34 44 C40 40 48 44 46 52 L46 70 C46 80 42 88 30 88 C20 88 14 80 14 70Z"
            fill="url(#r)" stroke="#8f1a15" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="12" y="76" width="36" height="14" rx="4" fill="#fff" stroke="#c9d6ec" stroke-width="2"/>
      <path d="M16 60 L44 60 M16 66 L44 66" stroke="#fff" stroke-width="2.4" opacity=".7" stroke-dasharray="4 3"/>
      <path d="M26 34 l3 5 3 -5 M22 46 l4 4 4 -4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="i-wave" style="transform-origin:72px 90px;animation-delay:.5s">
      <path d="M86 52 C88 36 84 24 74 24 C66 24 64 34 66 44 C60 40 52 44 54 52 L54 70 C54 80 58 88 70 88 C80 88 86 80 86 70Z"
            fill="url(#r)" stroke="#8f1a15" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="52" y="76" width="36" height="14" rx="4" fill="#fff" stroke="#c9d6ec" stroke-width="2"/>
      <path d="M56 60 L84 60 M56 66 L84 66" stroke="#fff" stroke-width="2.4" opacity=".7" stroke-dasharray="4 3"/>
      <path d="M74 34 l3 5 3 -5 M70 46 l4 4 4 -4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    </g>
  `);

  /* 18 — Houx --------------------------------------------------- */
  (function () {
    function leaf(rot, tone) {
      return '<g transform="translate(50 56) rotate(' + rot + ')">' +
        '<path d="M0 0 C-4 -6 -12 -8 -10 -16 C-14 -18 -14 -26 -8 -26 C-8 -32 -2 -34 0 -40 C2 -34 8 -32 8 -26 C14 -26 14 -18 10 -16 C12 -8 4 -6 0 0Z" fill="' + tone + '" stroke="#0f3d2c" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M0 0 L0 -34" stroke="#0f3d2c" stroke-width="1.2" opacity=".6"/></g>';
    }
    Icons.raw.houx = W(`
      <g class="i-bob">
        ${leaf(-60, '#17583f')}${leaf(60, '#17583f')}${leaf(-18, '#1f7352')}${leaf(18, '#1f7352')}${leaf(180, '#17583f')}
        <g class="i-pulse"><circle cx="42" cy="58" r="8" fill="#d63a30" stroke="#8f1a15" stroke-width="1.6"/><circle cx="39" cy="55" r="2.4" fill="#fff" opacity=".85"/></g>
        <g class="i-pulse" style="--d:.4s"><circle cx="58" cy="58" r="8" fill="#d63a30" stroke="#8f1a15" stroke-width="1.6"/><circle cx="55" cy="55" r="2.4" fill="#fff" opacity=".85"/></g>
        <g class="i-pulse" style="--d:.8s"><circle cx="50" cy="68" r="8" fill="#d63a30" stroke="#8f1a15" stroke-width="1.6"/><circle cx="47" cy="65" r="2.4" fill="#fff" opacity=".85"/></g>
      </g>
      <path class="i-twinkle" style="--d:.6s" d="M86 22 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fff"/>
    `);
  })();

  /* 19 — Maison en pain d'épices -------------------------------- */
  Icons.raw.maisonpe = W(`
    <defs>
      <linearGradient id="d" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d89a58"/><stop offset="1" stop-color="#9a5f2c"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="92" rx="40" ry="5" fill="#fff" opacity=".85"/>
    <g class="i-bob">
      <rect x="20" y="46" width="60" height="42" rx="3" fill="url(#d)" stroke="#7a4a20" stroke-width="2.4"/>
      <path d="M12 50 L50 16 L88 50Z" fill="#c9302a" stroke="#8f1a15" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M12 50 C20 56 26 44 34 52 C42 60 48 46 56 54 C64 62 70 46 78 54 C82 58 86 54 88 50 L82 44 L18 44Z" fill="#fff" stroke="#dfe8f7" stroke-width="1.4"/>
      <circle cx="40" cy="36" r="3.4" fill="#f8cd6e"/><circle cx="50" cy="30" r="3.4" fill="#1f7352"/><circle cx="60" cy="38" r="3.4" fill="#f8cd6e"/>
      <rect x="62" y="20" width="10" height="16" fill="#8a2f26"/><rect x="60" y="17" width="14" height="5" rx="2" fill="#fff"/>
      <rect x="42" y="62" width="16" height="26" rx="8" fill="#5a3a1c" stroke="#3f2810" stroke-width="1.6"/>
      <circle cx="54" cy="76" r="1.6" fill="#f8cd6e"/>
      <rect class="i-pulse" x="25" y="58" width="13" height="13" rx="2" fill="#ffd35f" stroke="#fff" stroke-width="2"/>
      <rect class="i-pulse" style="--d:.7s" x="62" y="58" width="13" height="13" rx="2" fill="#ffd35f" stroke="#fff" stroke-width="2"/>
      <path d="M31.5 58 L31.5 71 M25 64.5 L38 64.5 M68.5 58 L68.5 71 M62 64.5 L75 64.5" stroke="#fff" stroke-width="1.4"/>
      <g fill="#fff"><path d="M20 80 q4 -6 8 0z"/><path d="M72 80 q4 -6 8 0z"/></g>
      <circle cx="26" cy="84" r="3" fill="#d63a30"/><circle cx="74" cy="84" r="3" fill="#1f7352"/>
      <path d="M20 90 L12 90 M80 90 L88 90" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 5"/>
    </g>
  `);

  /* 20 — Guirlande lumineuse ------------------------------------ */
  (function () {
    const colors = ['#e04a3f', '#f8cd6e', '#4ad6b0', '#6aa8ff', '#f0705f', '#fde3a1'];
    let bulbs = '';
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const x = 18 + t * 64;
      const y = 28 + Math.sin(t * Math.PI) * 30 + (i % 2 ? 4 : 0);
      const c = colors[i % colors.length];
      bulbs += '<g class="i-pulse" style="--d:' + (i * .35).toFixed(2) + 's">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 12).toFixed(1) + '" r="10" fill="' + c + '" opacity=".25"/>' +
        '<rect x="' + (x - 2.4).toFixed(1) + '" y="' + (y - 2).toFixed(1) + '" width="4.8" height="6" rx="1" fill="#2c3a52"/>' +
        '<path d="M' + (x - 6) + ' ' + (y + 5) + ' C' + (x - 6) + ' ' + (y + 20) + ' ' + (x + 6) + ' ' + (y + 20) + ' ' + (x + 6) + ' ' + (y + 5) + 'Z" fill="' + c + '" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/>' +
        '<ellipse cx="' + (x - 2).toFixed(1) + '" cy="' + (y + 9).toFixed(1) + '" rx="1.6" ry="3" fill="#fff" opacity=".7"/></g>';
    }
    Icons.raw.guirlande = W(`
      <path d="M6 24 C30 70 70 70 94 24" fill="none" stroke="#17583f" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M6 24 C30 70 70 70 94 24" fill="none" stroke="#1f7352" stroke-width="1.4" stroke-dasharray="2 4"/>
      ${bulbs}
      <circle cx="6" cy="24" r="4" fill="#e0953a"/><circle cx="94" cy="24" r="4" fill="#e0953a"/>
    `);
  })();

  /* 21 — Étoile filante ----------------------------------------- */
  Icons.raw.filante = W(`
    <defs>
      <linearGradient id="t" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fde3a1"/>
      </linearGradient>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
    </defs>
    <g class="i-float">
      <path d="M92 6 L50 46 L56 52Z" fill="url(#t)"/>
      <path d="M96 22 L58 52 L62 58Z" fill="url(#t)" opacity=".6"/>
      <path d="M78 4 L48 40 L54 44Z" fill="url(#t)" opacity=".5"/>
      <path d="M38 40 L45 56 L62 58 L49 69 L53 86 L38 77 L23 86 L27 69 L14 58 L31 56Z" fill="url(#g)" stroke="#e0953a" stroke-width="2.4" stroke-linejoin="round" transform="translate(14 2)"/>
    </g>
    <path class="i-twinkle" style="--d:.2s" d="M14 20 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fff"/>
    <path class="i-twinkle" style="--d:1s" d="M24 82 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fde3a1"/>
    <circle class="i-twinkle" style="--d:1.5s" cx="84" cy="64" r="2.2" fill="#fff"/>
  `);

  /* 22 — Lettre au Père Noël ------------------------------------ */
  Icons.raw.lettre = W(`
    <defs>
      <linearGradient id="p" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff6e4"/><stop offset="1" stop-color="#e8d6b0"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="90" rx="38" ry="4" fill="#000" opacity=".16"/>
    <g class="i-bob">
      <rect x="10" y="26" width="80" height="58" rx="4" fill="url(#p)" stroke="#bda57a" stroke-width="2.4"/>
      <path d="M10 30 L50 62 L90 30" fill="none" stroke="#bda57a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M10 82 L38 54 M90 82 L62 54" stroke="#bda57a" stroke-width="2" fill="none"/>
      <g stroke="#c9302a" stroke-width="3" opacity=".9"><path d="M10 30 L10 84 M90 30 L90 84 M10 84 L90 84" stroke-dasharray="8 6"/></g>
      <path d="M10 26 L50 60 L90 26Z" fill="#f4e8cb" stroke="#bda57a" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="50" cy="58" r="10" fill="#c9302a" stroke="#8f1a15" stroke-width="1.8"/>
      <path d="M50 52 l2.4 4.8 5.2.8 -3.8 3.6 .9 5.2 -4.7 -2.5 -4.7 2.5 .9 -5.2 -3.8 -3.6 5.2 -.8z" fill="#fde3a1" transform="translate(0 -2) scale(1)" opacity=".9"/>
      <g transform="translate(70 6)">
        <rect width="22" height="26" rx="2" fill="#fff" stroke="#c9302a" stroke-width="1.6" transform="rotate(8 11 13)"/>
        <path d="M11 6 L13 11 L18 11 L14 14 L15.6 19 L11 16 L6.4 19 L8 14 L4 11 L9 11Z" fill="#f8cd6e" transform="rotate(8 11 13)"/>
      </g>
    </g>
    <path class="i-twinkle" style="--d:.3s" d="M10 12 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
  `);

  /* 23 — Traîneau ----------------------------------------------- */
  Icons.raw.traineau = W(`
    <defs>
      <linearGradient id="r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e04a3f"/><stop offset="1" stop-color="#8f1a15"/>
      </linearGradient>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
    </defs>
    <g class="i-bob">
      <path d="M6 70 C2 70 2 62 6 60 L90 60 C96 60 98 52 94 48" fill="none" stroke="url(#g)" stroke-width="5" stroke-linecap="round"/>
      <path d="M20 60 L20 72 M56 60 L56 72 M80 60 L80 72" stroke="#c07a28" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M14 72 C10 72 10 66 14 66 L90 66" fill="none" stroke="#e0953a" stroke-width="3" stroke-linecap="round"/>
      <path d="M12 30 C10 46 18 60 30 60 L84 60 C90 60 92 54 90 46 L88 30 C70 40 40 42 12 30Z" fill="url(#r)" stroke="#6e1410" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M12 30 C40 42 70 40 88 30" fill="none" stroke="#f8cd6e" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M22 46 C34 52 66 52 80 46" fill="none" stroke="#f8cd6e" stroke-width="2.4" stroke-dasharray="1 6" stroke-linecap="round"/>
      <g>
        <rect x="26" y="14" width="22" height="22" rx="3" fill="#2c5aa0" stroke="#102447" stroke-width="2"/>
        <rect x="35" y="14" width="4" height="22" fill="#f8cd6e"/><rect x="26" y="23" width="22" height="4" fill="#f8cd6e"/>
        <rect x="52" y="20" width="18" height="16" rx="3" fill="#1f7352" stroke="#0f3d2c" stroke-width="2"/>
        <rect x="59" y="20" width="4" height="16" fill="#f0705f"/>
        <rect x="68" y="10" width="14" height="26" rx="6" fill="#fff" stroke="#c9d6ec" stroke-width="2"/>
        <circle cx="75" cy="14" r="2" fill="#c9302a"/><circle cx="75" cy="22" r="2" fill="#c9302a"/>
      </g>
    </g>
    <path class="i-twinkle" style="--d:.2s" d="M10 16 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
    <path class="i-twinkle" style="--d:1.1s" d="M92 70 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fff"/>
  `);

  /* 24 — Sapin illuminé (icône + grande version pour la scène) --- */
  (function () {
    function lights(list) {
      return list.map(function (p, i) {
        const colors = ['#f8cd6e', '#e04a3f', '#6aa8ff', '#4ad6b0'];
        return '<circle class="t-light i-twinkle" style="--d:' + (i * .22).toFixed(2) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="2.8" fill="' + colors[i % 4] + '"/>';
      }).join('');
    }
    const pts = [[44, 34], [58, 40], [38, 52], [52, 56], [64, 60], [34, 70], [48, 72], [62, 76], [74, 78], [28, 84], [44, 86], [58, 88]];
    Icons.raw.sapin = W(`
      <defs>
        <linearGradient id="t" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2d9468"/><stop offset="1" stop-color="#0f3d2c"/>
        </linearGradient>
        <radialGradient id="h" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fde3a1" stop-opacity=".5"/><stop offset="1" stop-color="#fde3a1" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle class="i-pulse" cx="50" cy="50" r="48" fill="url(#h)"/>
      <rect x="44" y="84" width="12" height="10" rx="2" fill="#6a3f1a"/>
      <path d="M50 14 L68 42 L60 42 L78 66 L68 66 L88 88 L12 88 L32 66 L22 66 L40 42 L32 42Z" fill="url(#t)" stroke="#0a2a1e" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M50 14 L40 42 L22 66 L12 88 L50 88Z" fill="#000" opacity=".12"/>
      ${lights(pts)}
      <path d="M32 58 C44 66 58 62 70 54" fill="none" stroke="#f8cd6e" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 5"/>
      <path class="i-float" d="M50 2 L53.4 10 L62 11 L55.6 16.8 L57.4 25 L50 20.6 L42.6 25 L44.4 16.8 L38 11 L46.6 10Z" fill="#fde3a1" stroke="#e0953a" stroke-width="1.6" stroke-linejoin="round"/>
      <g><rect x="22" y="86" width="16" height="10" rx="2" fill="#c9302a"/><rect x="29" y="86" width="2.4" height="10" fill="#f8cd6e"/>
         <rect x="62" y="84" width="18" height="12" rx="2" fill="#2c5aa0"/><rect x="70" y="84" width="2.4" height="12" fill="#f8cd6e"/></g>
    `);
  })();
})();
