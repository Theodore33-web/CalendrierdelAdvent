/* ==========================================================
   LE PÈRE NOËL — passage du traîneau le soir du 24 décembre
   Dès 17 h le 24, le traîneau (8 rennes + Rudolph au nez rouge)
   traverse lentement tout l'écran, dans le ciel derrière la
   maison, avec une traînée d'étincelles et des clochettes
   dont le son suit le passage (gauche → droite, ou inverse).
   Premier passage 3,5 s après l'arrivée, puis toutes les 2 à 3 min.
   Test : ajouter ?santa=1 à l'adresse (n'importe quelle date).
   ========================================================== */
(function () {
  'use strict';

  const VB_W = 740;
  const VB_H = 140;
  const FLIGHT_MS = 26000;

  let layer = null;
  let flying = false;
  let nextAt = 0;
  let forced = false;
  let trailTimer = null;

  /* ---------- Dessin ---------- */
  function reindeer(i, rudolph) {
    const x = 190 + i * 58;
    const y = 66 - Math.round(7 * Math.sin(i * .8));
    const d = (i * .09).toFixed(2) + 's';
    let s = '<g transform="translate(' + x + ' ' + y + ')"><g class="rd" style="--d:' + d + '">';

    // pattes (derrière puis devant)
    s += '<path class="rd-leg b" style="--d:' + d + '" d="M20 34 L14 46 L16 58"/>';
    s += '<path class="rd-leg a" style="--d:' + d + '" d="M25 35 L29 48 L26 58"/>';
    s += '<path class="rd-leg a" style="--d:' + d + '" d="M38 35 L33 47 L36 58"/>';
    s += '<path class="rd-leg b" style="--d:' + d + '" d="M43 34 L47 46 L45 57"/>';

    // corps, cou, tête, queue, oreille
    s += '<ellipse class="sil" cx="30" cy="28" rx="20" ry="9"/>';
    s += '<path class="sil" d="M44 24 C50 20 54 14 56 8 L63 11 C61 20 56 28 48 34Z"/>';
    s += '<ellipse class="sil" cx="63" cy="8" rx="8" ry="4.6" transform="rotate(-18 63 8)"/>';
    s += '<circle class="sil" cx="9" cy="24" r="3.2"/>';
    s += '<path class="sil" d="M58 4 L55 -2 L61 1Z"/>';

    // bois
    s += '<path class="rd-ant" d="M61 3 L58 -8 M58 -8 L53 -12 M58 -8 L61 -13 M64 2 L67 -9 M67 -9 L63 -13 M67 -9 L71 -12"/>';

    // collier rouge + grelot doré
    s += '<path d="M51 14 L56 21" stroke="#d63a30" stroke-width="2.2" stroke-linecap="round" fill="none"/>';
    s += '<circle class="rd-bell" cx="56" cy="22.5" r="1.9" fill="#f8cd6e"/>';

    if (rudolph) {
      s += '<circle class="rudolph-glow" cx="71" cy="9.5" r="9" fill="#ff3b30"/>';
      s += '<circle cx="71" cy="9.5" r="3.2" fill="#ff5a4d" stroke="#fff" stroke-opacity=".7" stroke-width=".7"/>';
    }
    return s + '</g></g>';
  }

  function sleigh() {
    return '<g transform="translate(6 46)">' +
      // patins
      '<path d="M0 78 Q-8 70 4 64 L150 64 Q162 64 160 52" fill="none" stroke="#f8cd6e" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M18 64 L18 52 M62 64 L62 52 M120 64 L120 52" stroke="#f8cd6e" stroke-width="3" stroke-linecap="round"/>' +
      // sac de cadeaux
      '<path d="M16 28 C4 8 24 -6 46 4 C62 10 58 26 56 30Z" fill="#7a4a20" stroke="#f8cd6e" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<rect x="40" y="-8" width="16" height="14" rx="2" fill="#2c5aa0" stroke="#f8cd6e" stroke-width="1.4"/>' +
      '<rect x="46" y="-8" width="4" height="14" fill="#f8cd6e"/>' +
      '<rect x="60" y="-2" width="14" height="12" rx="2" fill="#1f7352" stroke="#f8cd6e" stroke-width="1.4"/>' +
      '<rect x="65" y="-2" width="4" height="12" fill="#f0705f"/>' +
      // coque
      '<path d="M10 22 Q6 54 38 56 L132 56 Q154 54 158 34 L158 18 Q116 30 70 28 Q34 28 10 22Z" fill="#b3261e" stroke="#f8cd6e" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M12 33 Q80 46 156 31" fill="none" stroke="#f8cd6e" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M24 46 Q80 54 146 44" fill="none" stroke="#f8cd6e" stroke-width="1.6" stroke-dasharray="1 6" stroke-linecap="round"/>' +
      // le Père Noël
      '<g transform="translate(104 4)">' +
      '<path d="M-12 28 C-14 10 -6 0 6 0 C18 0 22 10 20 28Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.4"/>' +
      '<rect x="-12" y="18" width="32" height="4" fill="#1b2638"/>' +
      '<rect x="3" y="17.4" width="6" height="5.2" rx="1" fill="#f8cd6e"/>' +
      '<path d="M16 8 L36 15" stroke="#d63a30" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="38" cy="15.5" r="3.6" fill="#fff"/>' +
      '<circle cx="6" cy="-8" r="8" fill="#f0c9a0"/>' +
      '<path d="M-1 -6 C-2 6 14 6 13 -6 C10 -2 2 -2 -1 -6Z" fill="#fff"/>' +
      '<circle cx="3" cy="-9" r="1.1" fill="#1b2638"/><circle cx="9" cy="-9" r="1.1" fill="#1b2638"/>' +
      '<path d="M-3 -12 C-2 -26 14 -26 15 -12Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.2"/>' +
      '<rect x="-4" y="-14" width="20" height="4.4" rx="2.2" fill="#fff"/>' +
      '<circle class="santa-pom" cx="18" cy="-23" r="3.4" fill="#fff"/>' +
      '</g>' +
      '</g>';
  }

  function svg() {
    let s = '<svg viewBox="0 0 ' + VB_W + ' ' + VB_H + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">';
    // rênes
    s += '<path d="M168 98 C300 84 480 82 700 80" fill="none" stroke="#f8cd6e" stroke-opacity=".7" stroke-width="1.3"/>';
    for (let i = 8; i >= 0; i--) s += reindeer(i, i === 8);
    s += sleigh();
    return s + '</svg>';
  }

  /* ---------- Règles ---------- */
  function isEvening() {
    const n = window.AventDates.now();
    const eve = n.getFullYear() === window.AventData.CONFIG.year && n.getMonth() === 11 && n.getDate() === 24;
    return eve && window.AventDates.hourFloat() >= 17;
  }

  function eligible() {
    return forced || isEvening();
  }

  /* ---------- Vol ---------- */
  function cleanup(node) {
    flying = false;
    clearInterval(trailTimer);
    trailTimer = null;
    window.AventAudio.stopBells();
    if (node && node.parentNode) node.parentNode.removeChild(node);
  }

  function fly(opts) {
    const o = opts || {};
    if (!layer || flying || Util.prefersReducedMotion()) return false;
    flying = true;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const dir = o.dir != null ? (o.dir < 0 ? -1 : 1) : (Math.random() < .5 ? 1 : -1);
    const width = Util.clamp(W * .7, 330, 840);
    const top = Util.clamp(H * (.07 + Math.random() * .1), 56, H * .2);
    const dur = o.duration || FLIGHT_MS;

    const node = Util.el('div', { class: 'santa-fly', style: { width: width + 'px', top: top + 'px' } });
    node.innerHTML = '<div class="santa-bob" style="transform:scaleX(' + dir + ')">' + svg() + '</div>';
    layer.appendChild(node);

    const from = dir > 0 ? -width - 40 : W + 40;
    const to = dir > 0 ? W + 40 : -width - 40;
    const anim = node.animate(
      [{ transform: 'translate3d(' + from + 'px,0,0)' }, { transform: 'translate3d(' + to + 'px,0,0)' }],
      { duration: dur, easing: 'linear', fill: 'forwards' }
    );

    window.AventAudio.bells(dur / 1000, dir);
    setTimeout(function () {
      if (flying) Util.toast('Ho ho ho ! Le Père Noël fait sa tournée…', 3800);
    }, 2200);

    // Traînée d'étincelles derrière le traîneau
    trailTimer = setInterval(function () {
      const r = node.getBoundingClientRect();
      const x = dir > 0 ? r.left + r.width * .03 : r.right - r.width * .03;
      if (x < -20 || x > window.innerWidth + 20) return;
      window.AventFX.sparkles(x, r.top + r.height * .64, 2);
    }, 150);

    anim.onfinish = function () { cleanup(node); };
    anim.oncancel = function () { cleanup(node); };
    return true;
  }

  /* ---------- Planification ---------- */
  function check() {
    if (flying || document.hidden) return;
    if (window.AventFireworks && window.AventFireworks.isRunning()) return;
    if (!eligible()) return;
    const now = Date.now();
    if (now < nextAt) return;
    if (fly()) nextAt = now + FLIGHT_MS + 120000 + Math.random() * 60000;
  }

  const Santa = {
    init() {
      layer = document.getElementById('santa-layer');
      try { forced = new URLSearchParams(window.location.search).get('santa') === '1'; } catch (e) { forced = false; }
      nextAt = Date.now() + 3500;
      setInterval(check, 2500);
    },
    isEvening: isEvening,
    /** Lance un passage tout de suite (utile pour les tests) */
    fly: fly,
    isFlying() { return flying; }
  };

  window.AventSanta = Santa;
})();
