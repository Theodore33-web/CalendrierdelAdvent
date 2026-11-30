/* ==========================================================
   MAISON ROUGE — toit enneigé, cheminée qui fume, guirlande de
   corniche, 24 cases à portes qui s'ouvrent.
   États d'une case :
     is-locked     pas encore le jour
     is-available  ouvrable (aujourd'hui ou jour dépassé)
     is-today      case du jour (cadre doré + étincelle)
     is-open       déjà ouverte (sauvegardée dans le localStorage)
   ========================================================== */
(function () {
  'use strict';

  const BULB_COLORS = ['#f8cd6e', '#e04a3f', '#4ad6b0', '#6aa8ff', '#f0705f'];

  let root = null;
  let onSelect = null;
  let cases = {};

  function roofSvg() {
    return '<svg viewBox="0 0 400 150" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="roofG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8352b"/><stop offset="1" stop-color="#5a1612"/></linearGradient>' +
      '<pattern id="roofT" width="22" height="16" patternUnits="userSpaceOnUse"><path d="M0 16 Q11 6 22 16" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="2"/></pattern>' +
      '</defs>' +
      '<path d="M-6 150 L200 6 L406 150 Z" fill="url(#roofG)"/>' +
      '<path d="M-6 150 L200 6 L406 150 Z" fill="url(#roofT)"/>' +
      '<path d="M-6 150 L200 6 L406 150" fill="none" stroke="#3d0e0a" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>' +
      // neige sur les pentes
      '<path d="M200 6 L-6 150 L10 150 Q28 128 48 138 Q70 108 92 112 Q120 78 146 74 Q172 44 200 34 Q228 44 254 74 Q280 78 308 112 Q330 108 352 138 Q372 128 390 150 L406 150 Z" fill="#f4f8ff"/>' +
      '<path d="M200 6 L-6 150 L10 150 Q28 128 48 138 Q70 108 92 112 Q120 78 146 74 Q172 44 200 34" fill="none" stroke="#c5d3ea" stroke-width="2" vector-effect="non-scaling-stroke"/>' +
      '</svg>';
  }

  function cornice() {
    const g = Util.el('div', { class: 'garland-eave', 'aria-hidden': 'true' });
    g.className = 'garland';
    for (let i = 0; i < 11; i++) {
      g.appendChild(Util.el('i', {
        class: 'bulb',
        style: { '--c': BULB_COLORS[i % BULB_COLORS.length], '--d': (i * .27).toFixed(2) + 's' }
      }));
    }
    return g;
  }

  function buildCase(item) {
    const day = item.day;
    const btn = Util.el('button', {
      class: 'case',
      type: 'button',
      'data-day': String(day),
      'aria-label': 'Case ' + day
    }, [
      Util.el('span', { class: 'case-frame' }),
      Util.el('span', { class: 'case-inside' }),
      Util.el('span', { class: 'case-door' }, [Util.el('span', { class: 'case-num', text: String(day) })])
    ]);
    if (day === 24) btn.classList.add('is-special');
    return btn;
  }

  function fillInside(day) {
    const c = cases[day];
    if (!c) return;
    const inside = Util.$('.case-inside', c);
    if (inside.firstChild) return;
    const item = window.AventData.DAYS[day - 1];
    inside.innerHTML = window.Icons.render(item.icon);
  }

  const House = {
    /** Construit la maison dans #house */
    build(selectCb) {
      root = document.getElementById('house');
      onSelect = selectCb;
      cases = {};
      root.innerHTML = '';

      const chimney = Util.el('div', { class: 'chimney', 'aria-hidden': 'true' }, [
        Util.el('i', { class: 'smoke' }), Util.el('i', { class: 'smoke' }), Util.el('i', { class: 'smoke' })
      ]);
      const roof = Util.el('div', { class: 'house-roof', html: roofSvg(), 'aria-hidden': 'true' });
      roof.style.zIndex = '1';
      roof.appendChild(Util.el('div', { class: 'attic' }));

      const grid = Util.el('div', { class: 'cases' });
      window.AventData.DAYS.forEach(function (item) {
        const c = buildCase(item);
        cases[item.day] = c;
        grid.appendChild(c);
      });

      const body = Util.el('div', { class: 'house-body' }, [cornice(), grid]);
      const ground = Util.el('div', { class: 'house-ground', 'aria-hidden': 'true' });

      root.appendChild(chimney);
      root.appendChild(roof);
      root.appendChild(body);
      root.appendChild(ground);

      root.addEventListener('click', function (e) {
        const c = e.target.closest ? e.target.closest('.case') : null;
        if (!c || !root.contains(c)) return;
        const day = Number(c.getAttribute('data-day'));
        if (typeof onSelect === 'function') onSelect(day, c);
      });

      House.refresh();
    },

    /** Met à jour l'état visuel de toutes les cases */
    refresh() {
      const opened = window.AventStorage.getOpened();
      const cur = window.AventDates.currentDay();
      Object.keys(cases).forEach(function (k) {
        const day = Number(k);
        const c = cases[k];
        const isOpen = opened.indexOf(day) !== -1;
        const locked = !window.AventDates.canOpen(day);
        c.classList.toggle('is-open', isOpen);
        c.classList.remove('is-opening');
        c.classList.toggle('is-locked', locked && !isOpen);
        c.classList.toggle('is-available', !locked && !isOpen);
        c.classList.toggle('is-today', day === cur && !isOpen);
        c.setAttribute('aria-disabled', locked && !isOpen ? 'true' : 'false');
        c.setAttribute('aria-label', 'Case ' + day + (isOpen ? ', ouverte' : (locked ? ', verrouillée' : ', à ouvrir')));
        if (isOpen) fillInside(day);
      });
      const n = opened.length;
      const counter = document.getElementById('progress-count');
      if (counter) counter.textContent = String(n);
    },

    getCase(day) { return cases[day] || null; },

    /** Anime l'ouverture de la porte puis fige l'état « ouvert » */
    playOpen(day) {
      const c = cases[day];
      if (!c) return Promise.resolve();
      fillInside(day);
      c.classList.remove('is-available', 'is-today', 'is-locked');
      c.classList.add('is-opening');
      return Util.wait(Util.prefersReducedMotion() ? 20 : 900).then(function () {
        c.classList.remove('is-opening');
        c.classList.add('is-open');
        const n = window.AventStorage.countOpened();
        const counter = document.getElementById('progress-count');
        if (counter) counter.textContent = String(n);
      });
    },

    /** Secousse d'une case verrouillée */
    shake(day) {
      const c = cases[day];
      if (!c) return;
      c.classList.remove('is-shaking');
      void c.offsetWidth;
      c.classList.add('is-shaking');
      setTimeout(function () { c.classList.remove('is-shaking'); }, 600);
    }
  };

  window.AventHouse = House;
})();
