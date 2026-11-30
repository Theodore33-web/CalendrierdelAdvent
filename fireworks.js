/* ==========================================================
   FEU D'ARTIFICE — moteur canvas (fusées, gerbes, saules, cœurs…)
   Décompte 5 secondes, spectacle d'environ 26 secondes, bouquet
   final, message « Bonne année ». Le ciel bascule en nuit douce.
   ========================================================== */
(function () {
  'use strict';

  const PALETTES = [
    ['#ffd35f', '#fff3b0', '#ffb347'],
    ['#ff5a5f', '#ffa3a6', '#ffffff'],
    ['#6aa8ff', '#bcd8ff', '#ffffff'],
    ['#4ad6b0', '#b6f5e3', '#ffffff'],
    ['#e07bff', '#f2c4ff', '#ffffff'],
    ['#ffffff', '#cfe3ff', '#ffd35f'],
    ['#ff9a3c', '#ffd08a', '#ff5a5f']
  ];
  const TYPES = ['peony', 'peony', 'ring', 'willow', 'double', 'heart', 'star', 'peony'];

  const SHOW_SECONDS = 26;
  const COUNTDOWN = 5;

  let overlay, canvas, ctx, msgEl, stopBtn;
  let W = 0, H = 0, dpr = 1;
  let running = false;
  let phase = 'idle'; // idle | countdown | show | tail
  let last = 0;
  let clock = 0;
  let nextLaunch = 0;
  let finaleDone = false;
  let rockets = [];
  let sparks = [];
  let flashes = [];
  let timers = [];
  let onEndCb = null;

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function later(fn, ms) {
    const id = setTimeout(function () {
      timers = timers.filter(function (t) { return t !== id; });
      fn();
    }, ms);
    timers.push(id);
  }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  /* ---------- Création ---------- */
  function launch(opts) {
    const o = opts || {};
    const x = o.x != null ? o.x : Util.rand(W * .12, W * .88);
    const ty = o.ty != null ? o.ty : Util.rand(H * .14, H * .5);
    rockets.push({
      x0: x + Util.rand(-30, 30), x: x, y: H + 12, tx: x, ty: ty,
      t: 0, dur: Util.rand(.85, 1.35),
      palette: o.palette || Util.pick(PALETTES),
      type: o.type || Util.pick(TYPES),
      big: !!o.big
    });
    if (window.AventAudio) window.AventAudio.launch();
  }

  /* Couleur pondérée : surtout la teinte principale, un peu de blanc */
  function pickColor(pal) {
    const r = Math.random();
    return r < .55 ? pal[0] : (r < .85 ? pal[1] : pal[2]);
  }

  function addSpark(x, y, vx, vy, color, life, extra) {
    const e = extra || {};
    sparks.push({
      x: x, y: y, px: x, py: y, vx: vx, vy: vy,
      life: life, max: life, c: color,
      size: e.size || Util.rand(2, 3.6),
      g: e.g != null ? e.g : 95,
      drag: e.drag || .984,
      flick: !!e.flick
    });
  }

  function explode(r) {
    const x = r.x, y = r.y;
    const pal = r.palette;
    const k = r.big ? 1.25 : 1;
    flashes.push({ x: x, y: y, r: 160 * k, life: .32, max: .32, c: pal[0] });
    if (window.AventAudio) window.AventAudio.boom(Util.rand(.45, .95) * k);

    let n, i, a, sp;
    switch (r.type) {
      case 'ring':
        n = Math.round(84 * k);
        const tilt = Util.rand(.35, 1);
        for (i = 0; i < n; i++) {
          a = (Math.PI * 2 * i) / n;
          sp = 230 * k;
          addSpark(x, y, Math.cos(a) * sp, Math.sin(a) * sp * tilt, pal[i % 2], Util.rand(1.5, 2), { drag: .978 });
        }
        break;

      case 'willow':
        n = Math.round(120 * k);
        for (i = 0; i < n; i++) {
          a = Util.rand(0, Math.PI * 2);
          sp = Util.rand(70, 240) * k;
          addSpark(x, y, Math.cos(a) * sp, Math.sin(a) * sp, '#ffd35f', Util.rand(2.6, 3.8), { g: 70, drag: .99, size: 1.6, flick: true });
        }
        break;

      case 'double':
        n = Math.round(90 * k);
        for (i = 0; i < n; i++) {
          a = Util.rand(0, Math.PI * 2);
          sp = Util.rand(250, 310) * k;
          addSpark(x, y, Math.cos(a) * sp, Math.sin(a) * sp, pickColor(pal), Util.rand(1.5, 2.1));
        }
        for (i = 0; i < 40; i++) {
          a = Util.rand(0, Math.PI * 2);
          sp = Util.rand(80, 140);
          addSpark(x, y, Math.cos(a) * sp, Math.sin(a) * sp, pal[1], Util.rand(1.2, 1.7));
        }
        break;

      case 'heart':
        n = 56;
        for (i = 0; i < n; i++) {
          const t = (Math.PI * 2 * i) / n;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
          addSpark(x, y, hx * 11 * k, -hy * 11 * k, i % 3 ? '#ff5a5f' : '#ffa3a6', Util.rand(1.6, 2.1), { drag: .975, g: 70 });
        }
        break;

      case 'star':
        n = 70;
        for (i = 0; i < n; i++) {
          a = (Math.PI * 2 * i) / n - Math.PI / 2;
          const m = Math.abs(((a + Math.PI / 2) / (Math.PI * 2 / 5)) % 1 - .5) * 2; // 0..1 en dents
          sp = (120 + m * 150) * k;
          addSpark(x, y, Math.cos(a) * sp, Math.sin(a) * sp, pal[i % 3], Util.rand(1.5, 2), { drag: .976, g: 70 });
        }
        break;

      default: // peony
        n = Math.round(Util.rand(120, 170) * k);
        for (i = 0; i < n; i++) {
          a = Util.rand(0, Math.PI * 2);
          sp = Util.rand(90, 340) * k;
          addSpark(x, y, Math.cos(a) * sp, Math.sin(a) * sp, pickColor(pal), Util.rand(1.4, 2.4), { flick: Math.random() > .75 });
        }
    }
  }

  /* ---------- Boucle ---------- */
  function update(dt) {
    // Fusées
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.t += dt;
      const p = Util.clamp(r.t / r.dur, 0, 1);
      const e = 1 - Math.pow(1 - p, 2.4);
      const px = r.x, py = r.y;
      r.x = Util.lerp(r.x0, r.tx, e);
      r.y = Util.lerp(H + 12, r.ty, e);
      if (Math.random() < .8) {
        addSpark(r.x + Util.rand(-1.5, 1.5), r.y, Util.rand(-14, 14), Util.rand(20, 60), '#ffd9a0', Util.rand(.3, .6), { size: 1.2, g: 30, drag: .96 });
      }
      if (p >= 1) { rockets.splice(i, 1); explode({ x: r.x, y: r.y, palette: r.palette, type: r.type, big: r.big }); }
    }

    // Étincelles
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life -= dt;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      s.px = s.x; s.py = s.y;
      const f = Math.pow(s.drag, dt * 60);
      s.vx *= f;
      s.vy = s.vy * f + s.g * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
    }

    for (let i = flashes.length - 1; i >= 0; i--) {
      flashes[i].life -= dt;
      if (flashes[i].life <= 0) flashes.splice(i, 1);
    }
  }

  function draw() {
    if (!sparks.length && !rockets.length && !flashes.length) {
      ctx.clearRect(0, 0, W, H);
      return;
    }
    // On estompe l'image précédente au lieu de l'effacer : traînées lumineuses
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 0; i < flashes.length; i++) {
      const f = flashes[i];
      const k = f.life / f.max;
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
      g.addColorStop(0, 'rgba(255,255,255,' + (.38 * k).toFixed(3) + ')');
      g.addColorStop(.35, f.c + Math.round(70 * k).toString(16).padStart(2, '0'));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
    }

    ctx.lineCap = 'round';
    for (let i = 0; i < rockets.length; i++) {
      const r = rockets[i];
      ctx.fillStyle = '#fff4d0';
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.6, 0, 6.2832);
      ctx.fill();
    }

    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i];
      const k = s.life / s.max;
      let a = k < .35 ? k / .35 : 1;
      if (s.flick) a *= .55 + .45 * Math.sin(s.life * 60 + i);
      ctx.globalAlpha = Util.clamp(a, 0, 1);
      ctx.strokeStyle = s.c;
      ctx.lineWidth = s.size * (.55 + .45 * k);
      ctx.beginPath();
      ctx.moveTo(s.px, s.py);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
      if (k > .45) {
        ctx.fillStyle = s.c;
        ctx.globalAlpha = Util.clamp(a, 0, 1) * .28;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2.6, 0, 6.2832);
        ctx.fill();
        ctx.globalAlpha = Util.clamp(a, 0, 1);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * .95, 0, 6.2832);
        ctx.fill();
      }
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function scheduleShow(dt) {
    clock += dt;
    if (phase !== 'show') return;

    // Bouquet final pendant les 4 dernières secondes
    const finaleStart = SHOW_SECONDS - 4.5;
    if (!finaleDone && clock >= finaleStart) {
      finaleDone = true;
      showMessage('Bonne année ' + (window.AventData.CONFIG.year + 1) + ' !');
      for (let i = 0; i < 14; i++) {
        later(function () {
          launch({ big: true, type: Util.pick(TYPES), x: Util.rand(W * .08, W * .92), ty: Util.rand(H * .1, H * .46) });
        }, i * 260);
      }
      if (window.AventAudio) window.AventAudio.finale();
    }

    if (clock < finaleStart && clock >= nextLaunch) {
      const ramp = Util.clamp(clock / 8, 0, 1);
      launch();
      if (ramp > .5 && Math.random() > .55) launch();
      nextLaunch = clock + Util.lerp(1.1, .5, ramp) + Util.rand(0, .45);
    }

    if (clock >= SHOW_SECONDS) { phase = 'tail'; hideMessageLater(); }
  }

  function tick(ts) {
    if (!running) return;
    const dt = Math.min(.05, (ts - last) / 1000 || 0);
    last = ts;
    if (phase === 'show' || phase === 'tail') scheduleShow(dt);
    update(dt);
    draw();
    if (phase === 'tail' && sparks.length === 0 && rockets.length === 0 && !timers.length) {
      Fireworks.stop(true);
      return;
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Messages ---------- */
  function showMessage(text, big) {
    if (!msgEl) return;
    msgEl.textContent = text;
    msgEl.classList.toggle('is-count', !big && /^\d$/.test(text));
    msgEl.classList.remove('is-visible');
    void msgEl.offsetWidth;
    msgEl.classList.add('is-visible');
  }
  function hideMessageLater() {
    later(function () { if (msgEl) msgEl.classList.remove('is-visible'); }, 2600);
  }

  /* ---------- API ---------- */
  const Fireworks = {
    init() {
      overlay = document.getElementById('fw-overlay');
      canvas = document.getElementById('fw-canvas');
      msgEl = document.getElementById('fw-message');
      stopBtn = document.getElementById('fw-stop');
      if (!overlay || !canvas) return;
      ctx = canvas.getContext('2d');
      resize();
      window.addEventListener('resize', Util.debounce(resize, 120));
      if (stopBtn) stopBtn.addEventListener('click', function () { Fireworks.stop(false); });
    },

    isRunning() { return running; },

    /** Lance décompte + spectacle */
    start(onEnd) {
      if (running || !overlay) return;
      running = true;
      onEndCb = onEnd || null;
      rockets = []; sparks = []; flashes = []; clearTimers();
      clock = 0; nextLaunch = 0; finaleDone = false;
      phase = 'countdown';
      resize();

      overlay.hidden = false;
      document.body.classList.add('fw-on');
      requestAnimationFrame(function () { overlay.classList.add('is-visible'); });
      if (window.AventBackground) window.AventBackground.forceNight(true);
      if (window.AventAudio) window.AventAudio.unlock();

      for (let n = COUNTDOWN; n >= 1; n--) {
        (function (num, delay) {
          later(function () {
            showMessage(String(num));
            if (window.AventAudio) window.AventAudio.blip(num === 1 ? 1175 : 880);
          }, delay);
        })(n, (COUNTDOWN - n) * 1000);
      }
      later(function () {
        phase = 'show';
        if (msgEl) msgEl.classList.remove('is-visible');
        launch({ x: W * .5, ty: H * .3, type: 'peony', big: true });
      }, COUNTDOWN * 1000);

      last = performance.now();
      requestAnimationFrame(tick);
    },

    /** Arrête (naturellement ou via le bouton) */
    stop(natural) {
      if (!running) return;
      running = false;
      phase = 'idle';
      clearTimers();
      rockets = []; sparks = []; flashes = [];
      if (ctx) ctx.clearRect(0, 0, W, H);
      if (msgEl) msgEl.classList.remove('is-visible');
      document.body.classList.remove('fw-on');
      if (overlay) {
        overlay.classList.remove('is-visible');
        setTimeout(function () { if (!running) overlay.hidden = true; }, 700);
      }
      if (window.AventBackground) window.AventBackground.forceNight(false);
      if (typeof onEndCb === 'function') { const cb = onEndCb; onEndCb = null; cb(!!natural); }
    },

    /** Gerbe isolée (utilisable ailleurs) */
    burst(x, y) {
      if (!ctx) return;
      explode({ x: x, y: y, palette: Util.pick(PALETTES), type: Util.pick(TYPES), big: false });
    }
  };

  window.AventFireworks = Fireworks;
})();
