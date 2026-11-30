/* ==========================================================
   CASE 24 — Le sapin et ses cadeaux
   Sapin SVG illuminé (étoile, boules, guirlandes, lumières) et
   8 cadeaux à déballer un par un. Chaque cadeau révèle une icône
   et un petit texte. L'état est sauvegardé dans le localStorage.
   Quand tout est ouvert : finale avec feux d'artifice.
   ========================================================== */
(function () {
  'use strict';

  let scene, treeEl, giftsEl, counterEl;
  let open = false;
  let onCloseCb = null;
  let busy = false;

  function seeded(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- Le sapin ---------- */
  const TIERS = [
    { ax: 150, ay: 34,  by: 150, hw: 70 },
    { ax: 150, ay: 92,  by: 232, hw: 100 },
    { ax: 150, ay: 152, by: 314, hw: 130 },
    { ax: 150, ay: 212, by: 388, hw: 150 }
  ];

  function halfWidthAt(t, y) {
    return t.hw * Util.clamp((y - t.ay) / (t.by - t.ay), 0, 1);
  }

  function treeSvg() {
    const rnd = seeded(2412);
    let s = '<svg viewBox="0 0 300 430" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">';
    s += '<defs>' +
      '<linearGradient id="trG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d9468"/><stop offset="1" stop-color="#0f4a34"/></linearGradient>' +
      '<linearGradient id="trD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".5" stop-color="#000" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="trH" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fde3a1" stop-opacity=".55"/><stop offset="1" stop-color="#fde3a1" stop-opacity="0"/></radialGradient>' +
      '</defs>';

    // Halo derrière le sapin
    s += '<circle class="i-pulse" cx="150" cy="210" r="190" fill="url(#trH)"/>';

    // Tronc
    s += '<rect x="132" y="384" width="36" height="34" rx="3" fill="#6a3f1a" stroke="#3f2810" stroke-width="2"/>';

    // Étages (du bas vers le haut)
    for (let i = TIERS.length - 1; i >= 0; i--) {
      const t = TIERS[i];
      const d = 'M' + t.ax + ' ' + t.ay + ' L' + (t.ax - t.hw) + ' ' + t.by +
        ' Q' + t.ax + ' ' + (t.by + 20) + ' ' + (t.ax + t.hw) + ' ' + t.by + ' Z';
      s += '<path d="' + d + '" fill="url(#trG)" stroke="#0a2a1e" stroke-width="3" stroke-linejoin="round"/>';
      s += '<path d="' + d + '" fill="url(#trD)"/>';
      // neige sur les pointes
      const sy = t.ay + (t.by - t.ay) * .2;
      const sw = halfWidthAt(t, sy);
      s += '<path d="M' + t.ax + ' ' + t.ay + ' L' + (t.ax + sw) + ' ' + sy + ' Q' + (t.ax + sw * .5) + ' ' + (sy + 8) + ' ' + t.ax + ' ' + (sy + 4) +
        ' Q' + (t.ax - sw * .5) + ' ' + (sy + 8) + ' ' + (t.ax - sw) + ' ' + sy + ' Z" fill="#f4f8ff" opacity=".92"/>';
    }

    // Guirlandes dorées
    [[96, 0], [128, 0], [178, 1], [218, 1], [262, 2], [302, 2], [338, 3], [372, 3]].forEach(function (g) {
      const t = TIERS[g[1]];
      const hw = halfWidthAt(t, g[0]) - 6;
      s += '<path d="M' + (t.ax - hw) + ' ' + g[0] + ' Q' + t.ax + ' ' + (g[0] + 26) + ' ' + (t.ax + hw) + ' ' + g[0] +
        '" fill="none" stroke="#f8cd6e" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 7"/>';
    });

    // Lumières
    const lightColors = ['#f8cd6e', '#e04a3f', '#6aa8ff', '#4ad6b0', '#f0705f'];
    for (let i = 0; i < 40; i++) {
      const t = TIERS[Math.floor(rnd() * TIERS.length)];
      const y = t.ay + 14 + rnd() * (t.by - t.ay - 26);
      const hw = halfWidthAt(t, y) - 10;
      const x = t.ax + (rnd() * 2 - 1) * hw;
      s += '<circle class="t-light" style="--d:' + (rnd() * 2.2).toFixed(2) + 's" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) +
        '" r="3.2" fill="' + lightColors[i % lightColors.length] + '"/>';
    }

    // Boules suspendues
    const ballColors = ['#e04a3f', '#f8cd6e', '#6aa8ff', '#e04a3f', '#f0705f', '#fde3a1'];
    for (let i = 0; i < 12; i++) {
      const t = TIERS[1 + Math.floor(rnd() * 3)];
      const y = t.ay + 30 + rnd() * (t.by - t.ay - 46);
      const hw = halfWidthAt(t, y) - 18;
      const x = t.ax + (rnd() * 2 - 1) * hw;
      const c = ballColors[i % ballColors.length];
      s += '<g class="t-ball" style="--d:' + (rnd() * 3).toFixed(2) + 's">' +
        '<line x1="' + x.toFixed(1) + '" y1="' + (y - 9).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (y - 4).toFixed(1) + '" stroke="#f8cd6e" stroke-width="1.4"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 3).toFixed(1) + '" r="8" fill="' + c + '" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/>' +
        '<ellipse cx="' + (x - 2.6).toFixed(1) + '" cy="' + (y - .5).toFixed(1) + '" rx="2" ry="3.2" fill="#fff" opacity=".6"/></g>';
    }

    // Étoile
    let star = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 11 : 24;
      star += (i ? 'L' : 'M') + (150 + Math.cos(a) * r).toFixed(1) + ' ' + (22 + Math.sin(a) * r).toFixed(1);
    }
    s += '<path class="t-star" d="' + star + 'Z" fill="#fde3a1" stroke="#e0953a" stroke-width="2.4" stroke-linejoin="round"/>';
    return s + '</svg>';
  }

  /* ---------- Un cadeau ---------- */
  function giftSvg(paper) {
    const a = paper[0], b = paper[1];
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<g class="g-wrap">' +
      '<ellipse cx="50" cy="95" rx="38" ry="4" fill="#000" opacity=".22"/>' +
      '<rect x="14" y="46" width="72" height="46" rx="4" fill="' + a + '" stroke="#000" stroke-opacity=".3" stroke-width="2"/>' +
      '<rect x="44" y="46" width="12" height="46" fill="' + b + '"/>' +
      '<rect x="14" y="46" width="72" height="9" fill="#000" opacity=".12"/>' +
      '<g class="g-glow"><ellipse cx="50" cy="46" rx="32" ry="11" fill="#ffe9ad"/><ellipse cx="50" cy="46" rx="20" ry="6" fill="#fff"/></g>' +
      '<g class="g-lid">' +
      '<rect x="9" y="32" width="82" height="17" rx="4" fill="' + a + '" stroke="#000" stroke-opacity=".3" stroke-width="2"/>' +
      '<rect x="44" y="32" width="12" height="17" fill="' + b + '"/>' +
      '<path d="M50 32 C36 16 20 20 25 29 C29 35 43 35 50 32Z" fill="' + b + '" stroke="#000" stroke-opacity=".3" stroke-width="1.6"/>' +
      '<path d="M50 32 C64 16 80 20 75 29 C71 35 57 35 50 32Z" fill="' + b + '" stroke="#000" stroke-opacity=".3" stroke-width="1.6"/>' +
      '<circle cx="50" cy="32" r="5" fill="' + b + '" stroke="#000" stroke-opacity=".3" stroke-width="1.6"/>' +
      '</g></g></svg>';
  }

  function buildGifts() {
    giftsEl.innerHTML = '';
    const list = window.AventData.GIFTS;
    list.forEach(function (g, i) {
      const done = window.AventStorage.isGiftOpened(g.id);
      const btn = Util.el('button', {
        class: 'gift' + (done ? ' is-open' : ' is-new'),
        type: 'button',
        'data-gift': g.id,
        style: { '--i': String(i) },
        'aria-label': 'Cadeau ' + (i + 1) + (done ? ', ouvert : ' + g.title : ', à ouvrir')
      });
      btn.innerHTML = giftSvg(g.paper) + '<div class="g-mini">' + (done ? window.Icons.render(g.icon) : '') + '</div>';
      giftsEl.appendChild(btn);
    });
    updateCounter();
  }

  function updateCounter() {
    const total = window.AventData.GIFTS.length;
    const n = window.AventStorage.getGifts().length;
    counterEl.textContent = n + ' / ' + total + (n === 1 ? ' cadeau ouvert' : ' cadeaux ouverts');
  }

  function allOpened() {
    return window.AventStorage.getGifts().length >= window.AventData.GIFTS.length;
  }

  /* ---------- Ouverture d'un cadeau ---------- */
  function onGiftClick(btn) {
    if (busy) return;
    const id = btn.getAttribute('data-gift');
    const g = window.AventData.GIFTS.filter(function (x) { return x.id === id; })[0];
    if (!g) return;
    busy = true;

    const wasOpen = window.AventStorage.isGiftOpened(id);
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 3;

    if (!wasOpen) {
      window.AventStorage.markGiftOpened(id);
      btn.classList.remove('is-new');
      const mini = Util.$('.g-mini', btn);
      mini.innerHTML = window.Icons.render(g.icon);
      btn.classList.add('is-open');
      btn.setAttribute('aria-label', 'Cadeau ouvert : ' + g.title);
      window.AventAudio.gift();
      window.AventFX.sparkles(cx, cy, 20);
      Util.vibrate(25);
      updateCounter();
    }

    Util.wait(wasOpen ? 0 : 650).then(function () {
      return window.AventModal.gift.open(g, {
        onClose: function () {
          busy = false;
          if (allOpened() && !window.AventStorage.isFinaleSeen()) showFinale();
        }
      });
    }).catch(function () { busy = false; });
  }

  /* ---------- Finale ---------- */
  function showFinale() {
    const fin = document.getElementById('finale');
    window.AventStorage.markFinaleSeen();
    fin.hidden = false;
    Util.nextFrame().then(function () { fin.classList.add('is-visible'); });
    window.AventAudio.finale();
    window.AventFX.fireworkShow(9);
    window.AventBackground.pulse(1.2);
  }

  function closeFinale() {
    const fin = document.getElementById('finale');
    fin.classList.remove('is-visible');
    setTimeout(function () { fin.hidden = true; }, 700);
  }

  /* ---------- API ---------- */
  const Tree = {
    init() {
      scene = document.getElementById('tree-scene');
      treeEl = document.getElementById('tree');
      giftsEl = document.getElementById('gifts');
      counterEl = document.getElementById('tree-counter');

      document.getElementById('tree-back').addEventListener('click', function () { Tree.close(); });
      giftsEl.addEventListener('click', function (e) {
        const b = e.target.closest ? e.target.closest('.gift') : null;
        if (b) onGiftClick(b);
      });
      document.getElementById('finale-close').addEventListener('click', closeFinale);

      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || !open) return;
        if (window.AventModal.gift.isOpen()) return;
        const fin = document.getElementById('finale');
        if (!fin.hidden) { closeFinale(); return; }
        Tree.close();
      });
    },

    isOpen() { return open; },

    open(cb) {
      if (open) return Promise.resolve();
      open = true;
      busy = false;
      onCloseCb = cb || null;
      treeEl.innerHTML = treeSvg();
      buildGifts();
      scene.hidden = false;
      window.AventBackground.setMood('tree');
      return Util.nextFrame().then(function () { scene.classList.add('is-visible'); });
    },

    close() {
      if (!open) return Promise.resolve();
      open = false;
      scene.classList.remove('is-visible');
      window.AventBackground.setMood('calendar');
      return Util.wait(Util.prefersReducedMotion() ? 20 : 800).then(function () {
        scene.hidden = true;
        const cb = onCloseCb;
        onCloseCb = null;
        if (typeof cb === 'function') cb();
      });
    }
  };

  window.AventTree = Tree;
})();
