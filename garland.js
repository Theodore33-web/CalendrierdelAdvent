/* ==========================================================
   GUIRLANDE DE NOËL ANIMÉE
   Fil de sapin en festons sur toute la largeur, ampoules qui
   clignotent en chenillard, baies rouges, étoiles dorées aux
   attaches, léger balancement. Reconstruite au redimensionnement.
   ========================================================== */
(function () {
  'use strict';

  const COLORS = ['#e04a3f', '#f8cd6e', '#4ad6b0', '#6aa8ff', '#f0705f', '#fde3a1'];
  let host = null;

  function quad(p0, p1, p2, t) {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
    };
  }

  function star(cx, cy, r) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 ? r * .45 : r;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rad).toFixed(1) + ' ' + (cy + Math.sin(a) * rad).toFixed(1);
    }
    return d + 'Z';
  }

  function build() {
    if (!host) return;
    const w = window.innerWidth;
    const compact = w < 520;
    const swagW = compact ? 150 : Util.clamp(w / 7, 170, 240);
    const swags = Math.max(2, Math.round(w / swagW));
    const sw = w / swags;
    const sag = compact ? 26 : 36;
    const y0 = 5;
    const height = y0 + sag + 46;

    let wire = '';
    let needles = '';
    let bulbs = '';
    let extras = '';
    let n = 0;

    for (let s = 0; s < swags; s++) {
      const p0 = { x: s * sw, y: y0 };
      const p2 = { x: (s + 1) * sw, y: y0 };
      const p1 = { x: s * sw + sw / 2, y: y0 + sag * 2 };
      const d = 'M' + p0.x + ' ' + p0.y + ' Q' + p1.x + ' ' + p1.y + ' ' + p2.x + ' ' + p2.y;

      wire += '<path d="' + d + '" fill="none" stroke="#0c3324" stroke-width="5" stroke-linecap="round"/>';
      needles += '<path d="' + d + '" fill="none" stroke="#1f7352" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="1.5 3.2"/>';
      needles += '<path d="' + d + '" fill="none" stroke="#2d9468" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="1 6" stroke-dashoffset="2"/>';

      const count = compact ? 5 : 7;
      for (let k = 1; k <= count; k++) {
        const t = k / (count + 1);
        const p = quad(p0, p1, p2, t);
        const c = COLORS[n % COLORS.length];
        const delay = ((n % 6) * .38).toFixed(2);
        const len = 9 + (n % 3) * 3;
        bulbs +=
          '<g class="g-bulb" style="--d:' + delay + 's;--c:' + c + '">' +
          '<line x1="' + p.x.toFixed(1) + '" y1="' + p.y.toFixed(1) + '" x2="' + p.x.toFixed(1) + '" y2="' + (p.y + 3).toFixed(1) + '" stroke="#0c3324" stroke-width="1.4"/>' +
          '<rect x="' + (p.x - 2.4).toFixed(1) + '" y="' + (p.y + 2).toFixed(1) + '" width="4.8" height="4.6" rx="1" fill="#2c3a52"/>' +
          '<circle class="g-halo" cx="' + p.x.toFixed(1) + '" cy="' + (p.y + 6 + len / 2).toFixed(1) + '" r="' + (len + 3) + '" fill="' + c + '"/>' +
          '<path d="M' + (p.x - 3.6).toFixed(1) + ' ' + (p.y + 6.4).toFixed(1) +
          ' C' + (p.x - 4.4).toFixed(1) + ' ' + (p.y + 6 + len).toFixed(1) + ' ' + (p.x + 4.4).toFixed(1) + ' ' + (p.y + 6 + len).toFixed(1) + ' ' + (p.x + 3.6).toFixed(1) + ' ' + (p.y + 6.4).toFixed(1) +
          'Z" fill="' + c + '" stroke="#fff" stroke-opacity=".45" stroke-width=".8"/>' +
          '<ellipse cx="' + (p.x - 1.2).toFixed(1) + '" cy="' + (p.y + 9).toFixed(1) + '" rx=".9" ry="2" fill="#fff" opacity=".7"/>' +
          '</g>';
        n++;
        // baies entre deux ampoules
        if (k < count && k % 2 === 0) {
          const q = quad(p0, p1, p2, (k + .5) / (count + 1));
          extras += '<circle cx="' + q.x.toFixed(1) + '" cy="' + (q.y + 1.5).toFixed(1) + '" r="2.6" fill="#d63a30" stroke="#8f1a15" stroke-width=".8"/>' +
            '<circle cx="' + (q.x - .8).toFixed(1) + '" cy="' + (q.y + .6).toFixed(1) + '" r=".8" fill="#fff" opacity=".85"/>';
        }
      }

      // Étoile dorée à l'attache
      extras += '<g class="g-star" style="--d:' + (s * .5).toFixed(2) + 's"><path d="' + star(p0.x, p0.y + 2, 6.4) + '" fill="#f8cd6e" stroke="#c07a28" stroke-width=".9" stroke-linejoin="round"/></g>';
    }
    extras += '<g class="g-star"><path d="' + star(w, y0 + 2, 6.4) + '" fill="#f8cd6e" stroke="#c07a28" stroke-width=".9" stroke-linejoin="round"/></g>';

    host.innerHTML =
      '<svg class="garland-svg" width="' + w + '" height="' + height + '" viewBox="0 0 ' + w + ' ' + height + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g class="garland-sway">' + wire + needles + extras + bulbs + '</g></svg>';
  }

  const Garland = {
    init(el) {
      host = el;
      build();
      window.addEventListener('resize', Util.debounce(build, 150));
    },
    show(on) { if (host) host.classList.toggle('is-hidden', !on); }
  };

  window.AventGarland = Garland;
})();
