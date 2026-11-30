/* ==========================================================
   EFFETS — confettis dorés, étincelles, feu d'artifice
   Rendu en DOM léger dans #fx-layer (au-dessus de tout).
   ========================================================== */
(function () {
  'use strict';

  const COLORS = ['#f8cd6e', '#fde3a1', '#e04a3f', '#f5f8ff', '#1f7352', '#f0705f'];

  function layer() { return document.getElementById('fx-layer'); }

  function spawn(node, lifetime) {
    const l = layer();
    if (!l) return;
    l.appendChild(node);
    setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, lifetime);
  }

  const FX = {
    /** Explosion de confettis depuis un point (x, y en pixels) */
    confetti(x, y, count) {
      if (Util.prefersReducedMotion()) return;
      const n = count || 46;
      for (let i = 0; i < n; i++) {
        const w = Util.rand(5, 10);
        const h = Util.rand(7, 14);
        const angle = Util.rand(-Math.PI, 0) + Util.rand(-.4, .4);
        const speed = Util.rand(140, 420);
        const dx = Math.cos(angle) * speed;
        const dy = Math.sin(angle) * speed;
        const fall = Util.rand(260, 520);
        const rot = Util.rand(-720, 720);
        const dur = Util.rand(1500, 2600);

        const piece = Util.el('i', {
          style: {
            position: 'absolute',
            left: x + 'px',
            top: y + 'px',
            width: w + 'px',
            height: h + 'px',
            background: Util.pick(COLORS),
            borderRadius: Math.random() > .6 ? '50%' : '2px',
            opacity: '1',
            willChange: 'transform, opacity'
          }
        });

        piece.animate([
          { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
          { transform: 'translate(' + dx * .6 + 'px,' + dy * .6 + 'px) rotate(' + rot * .5 + 'deg)', opacity: 1, offset: .38 },
          { transform: 'translate(' + dx + 'px,' + (dy + fall) + 'px) rotate(' + rot + 'deg)', opacity: 0 }
        ], { duration: dur, easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'forwards' });

        spawn(piece, dur + 100);
      }
    },

    /** Étincelles dorées qui montent */
    sparkles(x, y, count) {
      if (Util.prefersReducedMotion()) return;
      const n = count || 18;
      for (let i = 0; i < n; i++) {
        const size = Util.rand(4, 11);
        const dx = Util.rand(-80, 80);
        const dy = Util.rand(-130, -30);
        const dur = Util.rand(900, 1700);
        const s = Util.el('i', {
          style: {
            position: 'absolute',
            left: x + 'px',
            top: y + 'px',
            width: size + 'px',
            height: size + 'px',
            background: 'radial-gradient(circle, #fff 0%, #fde3a1 40%, rgba(248,205,110,0) 70%)',
            borderRadius: '50%',
            boxShadow: '0 0 ' + size * 2 + 'px rgba(253,227,161,.9)'
          }
        });
        s.animate([
          { transform: 'translate(0,0) scale(.3)', opacity: 0 },
          { transform: 'translate(' + dx * .5 + 'px,' + dy * .5 + 'px) scale(1)', opacity: 1, offset: .35 },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.2)', opacity: 0 }
        ], { duration: dur, easing: 'ease-out', fill: 'forwards' });
        spawn(s, dur + 100);
      }
    },

    /** Un tir de feu d'artifice (gerbe circulaire) */
    firework(x, y) {
      if (Util.prefersReducedMotion()) return;
      const color = Util.pick(COLORS);
      const n = 26;
      for (let i = 0; i < n; i++) {
        const angle = (Math.PI * 2 * i) / n + Util.rand(-.08, .08);
        const dist = Util.rand(70, 150);
        const dur = Util.rand(900, 1400);
        const p = Util.el('i', {
          style: {
            position: 'absolute',
            left: x + 'px',
            top: y + 'px',
            width: '5px',
            height: '5px',
            borderRadius: '50%',
            background: color,
            boxShadow: '0 0 10px ' + color
          }
        });
        p.animate([
          { transform: 'translate(0,0) scale(1)', opacity: 1 },
          { transform: 'translate(' + Math.cos(angle) * dist + 'px,' + (Math.sin(angle) * dist + 30) + 'px) scale(.2)', opacity: 0 }
        ], { duration: dur, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' });
        spawn(p, dur + 100);
      }
    },

    /** Salve de feux d'artifice répartis sur l'écran */
    fireworkShow(rounds) {
      if (Util.prefersReducedMotion()) return;
      const total = rounds || 8;
      for (let i = 0; i < total; i++) {
        setTimeout(function () {
          FX.firework(
            Util.rand(window.innerWidth * .15, window.innerWidth * .85),
            Util.rand(window.innerHeight * .12, window.innerHeight * .5)
          );
        }, i * 420);
      }
    },

    /** Position (centre) d'un élément à l'écran */
    centerOf(node) {
      const r = node.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
  };

  window.AventFX = FX;
})();
