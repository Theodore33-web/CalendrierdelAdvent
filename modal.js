/* ==========================================================
   FENÊTRES D'OUVERTURE
   - day  : une case du calendrier (décor flouté derrière)
   - gift : un cadeau du sapin
   Gèrent focus, Échap, clic sur le fond, animations d'entrée/sortie.
   ========================================================== */
(function () {
  'use strict';

  function create(cfg) {
    const root = document.getElementById(cfg.root);
    let lastFocus = null;
    let isOpen = false;
    let closing = false;
    let afterClose = null;

    function setContent(data) {
      Util.$(cfg.title).textContent = data.title;
      Util.$(cfg.text).textContent = data.text;
      Util.$(cfg.icon).innerHTML = window.Icons.render(data.icon);
      if (cfg.dayNum && data.day) Util.$(cfg.dayNum).textContent = String(data.day);
    }

    function open(data, opts) {
      if (isOpen) return Promise.resolve();
      const o = opts || {};
      isOpen = true;
      closing = false;
      afterClose = o.onClose || null;
      lastFocus = document.activeElement;
      setContent(data);

      root.hidden = false;
      root.classList.remove('is-closing');
      if (cfg.blurTarget) {
        const t = Util.$(cfg.blurTarget);
        if (t) t.classList.add('is-blurred');
      }

      return Util.nextFrame().then(function () {
        root.classList.add('is-visible');
        const btn = Util.$(cfg.closeBtn);
        if (btn) setTimeout(function () { try { btn.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }, 900);

        if (typeof o.onOpen === 'function') o.onOpen();
        // Confettis dorés quand l'icône apparaît
        setTimeout(function () {
          const iconEl = Util.$(cfg.icon);
          if (!iconEl || !isOpen) return;
          const c = window.AventFX.centerOf(iconEl);
          window.AventFX.confetti(c.x, c.y, 52);
          window.AventFX.sparkles(c.x, c.y, 22);
        }, 520);
      });
    }

    function close() {
      if (!isOpen || closing) return Promise.resolve();
      closing = true;
      root.classList.add('is-closing');
      if (cfg.blurTarget) {
        const t = Util.$(cfg.blurTarget);
        if (t) t.classList.remove('is-blurred');
      }
      return Util.wait(Util.prefersReducedMotion() ? 20 : 450).then(function () {
        root.classList.remove('is-visible', 'is-closing');
        root.hidden = true;
        isOpen = false;
        closing = false;
        if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
        const cb = afterClose;
        afterClose = null;
        if (typeof cb === 'function') cb();
      });
    }

    // Fermeture : fond ou boutons marqués
    root.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[' + cfg.closeAttr + ']')) close();
    });

    return {
      open: open,
      close: close,
      isOpen: function () { return isOpen; }
    };
  }

  const day = create({
    root: 'modal', title: '#modal-title', text: '#modal-text', icon: '#modal-icon',
    dayNum: '#modal-day-num', closeBtn: '#modal-close', closeAttr: 'data-close',
    blurTarget: '#screen-calendar'
  });

  const gift = create({
    root: 'gift-modal', title: '#gift-title', text: '#gift-text', icon: '#gift-icon',
    closeBtn: '#gift-close', closeAttr: 'data-close-gift', blurTarget: null
  });

  // Échap ferme la fenêtre du dessus
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (gift.isOpen()) gift.close();
    else if (day.isOpen()) day.close();
  });

  window.AventModal = { day: day, gift: gift };
})();
