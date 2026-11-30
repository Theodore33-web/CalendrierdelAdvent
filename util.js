/* ==========================================================
   UTILITAIRES
   ========================================================== */
(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const Util = {
    /** Raccourcis DOM */
    $(sel, root) { return (root || document).querySelector(sel); },
    $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); },

    /** Crée un élément avec classes / attributs / enfants */
    el(tag, props, children) {
      const node = document.createElement(tag);
      if (props) {
        Object.keys(props).forEach(function (k) {
          const v = props[k];
          if (k === 'class') node.className = v;
          else if (k === 'text') node.textContent = v;
          else if (k === 'html') node.innerHTML = v;
          else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
          else if (k.slice(0, 2) === 'on' && typeof v === 'function') node.addEventListener(k.slice(2), v);
          else if (v !== false && v != null) node.setAttribute(k, v);
        });
      }
      (children || []).forEach(function (c) {
        if (c == null) return;
        node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      });
      return node;
    },

    /** Élément SVG */
    svg(tag, attrs) {
      const node = document.createElementNS(SVG_NS, tag);
      if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
      return node;
    },

    /** Nombres aléatoires */
    rand(min, max) { return Math.random() * (max - min) + min; },
    randInt(min, max) { return Math.floor(Util.rand(min, max + 1)); },
    pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
    clamp(v, a, b) { return Math.min(b, Math.max(a, v)); },
    lerp(a, b, t) { return a + (b - a) * t; },

    /** Attente (Promesse) */
    wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); },

    /** Attend un événement transitionend / animationend (avec garde-fou) */
    afterTransition(node, ms) {
      return new Promise(function (resolve) {
        let done = false;
        function finish() { if (done) return; done = true; node.removeEventListener('transitionend', finish); resolve(); }
        node.addEventListener('transitionend', finish);
        setTimeout(finish, ms || 1200);
      });
    },

    /** Version "frame" sûre de requestAnimationFrame */
    nextFrame() { return new Promise(function (r) { requestAnimationFrame(function () { requestAnimationFrame(r); }); }); },

    /** Préférence de mouvement réduit */
    prefersReducedMotion() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },

    /** Petite vibration (mobile) */
    vibrate(pattern) {
      try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* ignore */ }
    },

    /** Message éphémère */
    toast(message, ms) {
      const t = document.getElementById('toast');
      if (!t) return;
      t.textContent = message;
      t.classList.add('is-visible');
      clearTimeout(Util._toastTimer);
      Util._toastTimer = setTimeout(function () { t.classList.remove('is-visible'); }, ms || 2600);
    },

    /** Pluriel simple */
    plural(n, one, many) { return n + ' ' + (n > 1 ? many : one); },

    /** Debounce */
    debounce(fn, ms) {
      let t;
      return function () {
        const args = arguments, ctx = this;
        clearTimeout(t);
        t = setTimeout(function () { fn.apply(ctx, args); }, ms);
      };
    }
  };

  window.Util = Util;
})();
