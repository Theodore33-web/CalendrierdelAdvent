/* ==========================================================
   DÉCOR ANIMÉ — canvas plein écran
   Ciel nocturne, étoiles, lune, aurore douce, collines
   enneigées avec sapins, neige en 3 plans, étoile filante
   et traîneau qui traverse le ciel de temps en temps.
   ========================================================== */
(function () { 
  'use strict';

  let canvas, ctx;
  let W = 0, H = 0, dpr = 1;
  let running = false;
  let lastTs = 0;
  let time = 0;

  let skyGrad = null;
  let stars = [];
  let flakes = [];
  let hills = [];
  let shooting = null;
  let sleigh = null;
  let nextShoot = 5;
  let nextSleigh = 16;
  let glow = 0;
  const pointer = { x: 0, tx: 0 };

  /* ---------- Cycle jour / nuit ----------
     Chaque repère : heure, 4 couleurs du ciel (haut → horizon),
     part de nuit (étoiles, lune, aurore) et teinte ambiante rgba. */
  const SKY_KEYS = [
    { h: 0,  c: ['#040a18', '#0b1a33', '#173560', '#2a5384'], night: 1,   amb: [0, 0, 0, 0] },
    { h: 5,  c: ['#050c1c', '#0e2040', '#1d3f70', '#34608f'], night: 1,   amb: [0, 0, 0, 0] },
    { h: 7,  c: ['#2b4a7e', '#7a8fc0', '#f0a58a', '#ffd9a8'], night: .3,  amb: [255, 190, 140, .12] },
    { h: 9.5, c: ['#4a86d1', '#7fb2e6', '#b6d8f2', '#e3f0fa'], night: 0,  amb: [255, 240, 210, .05] },
    { h: 13, c: ['#2f78d0', '#5aa0e6', '#8cc4f0', '#c8e4f8'], night: 0,   amb: [255, 255, 255, .04] },
    { h: 16, c: ['#3f74c2', '#7fa0d0', '#e8c79a', '#f6dcb0'], night: 0,   amb: [255, 214, 150, .10] },
    { h: 18, c: ['#27406e', '#7a5a86', '#e0795a', '#f6b366'], night: .15, amb: [255, 140, 90, .14] },
    { h: 20, c: ['#0e1a3a', '#2a2a5e', '#6a3a6e', '#c0605a'], night: .7,  amb: [200, 110, 120, .08] },
    { h: 22, c: ['#050c1c', '#0b1a33', '#173560', '#2a5384'], night: 1,   amb: [0, 0, 0, 0] },
    { h: 24, c: ['#040a18', '#0b1a33', '#173560', '#2a5384'], night: 1,   amb: [0, 0, 0, 0] }
  ];
  const sky = {
    c: [[4, 10, 24], [11, 26, 51], [23, 53, 96], [42, 83, 132]],
    night: 1, amb: [0, 0, 0, 0], hour: 0, phase: 'night', scrim: -1
  };

  // Bascule douce vers la nuit (spectacle de feu d'artifice)
  const force = { k: 0, target: 0 };

  function hexRgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mixRgb(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }
  function rgbCss(c, a) {
    return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (a == null ? 1 : a) + ')';
  }
  function phaseOf(h) {
    if (h < 5.5 || h >= 21.5) return 'night';
    if (h < 9.5) return 'morning';
    if (h < 15) return 'day';
    if (h < 17) return 'golden';
    if (h < 19) return 'sunset';
    return 'dusk';
  }

  function updateSky() {
    const hour = window.AventDates ? window.AventDates.hourFloat() : 22;
    let i = 0;
    while (i < SKY_KEYS.length - 2 && hour >= SKY_KEYS[i + 1].h) i++;
    const a = SKY_KEYS[i], b = SKY_KEYS[i + 1];
    const t = Util.clamp((hour - a.h) / (b.h - a.h), 0, 1);
    const e = t * t * (3 - 2 * t);
    for (let k = 0; k < 4; k++) sky.c[k] = mixRgb(hexRgb(a.c[k]), hexRgb(b.c[k]), e);
    sky.night = Util.lerp(a.night, b.night, e);
    sky.amb = a.amb.map(function (v, k) { return Util.lerp(v, b.amb[k], e); });
    if (force.k > .001) {
      const nk = SKY_KEYS[0];
      for (let k = 0; k < 4; k++) sky.c[k] = mixRgb(sky.c[k], hexRgb(nk.c[k]), force.k);
      sky.night = Util.lerp(sky.night, 1, force.k);
      sky.amb[3] *= (1 - force.k);
    }
    sky.hour = hour;
    const phase = phaseOf(hour);
    if (phase !== sky.phase) {
      sky.phase = phase;
      document.documentElement.setAttribute('data-phase', phase);
    }
    // Voile sombre derrière les textes quand le ciel est clair
    const scrim = Math.round(.5 * (1 - sky.night) * 100) / 100;
    if (scrim !== sky.scrim) {
      sky.scrim = scrim;
      document.documentElement.style.setProperty('--scrim', String(scrim));
    }
  }

  const mood = {
    cur: { snow: 1, aurora: 1, wind: 0 },
    target: { snow: 1, aurora: 1, wind: 0 }
  };
  const MOODS = {
    home: { snow: 1, aurora: 1, wind: 8 },
    calendar: { snow: .75, aurora: .6, wind: 4 },
    tree: { snow: 1.15, aurora: .9, wind: 12 }
  };

  /* Générateur pseudo-aléatoire à graine : décor stable à chaque redimensionnement */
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

  /* ---------- Construction du décor ---------- */
  function build() {
    const rnd = seeded(2412);

    // Ciel
    skyGrad = ctx.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, '#040a18');
    skyGrad.addColorStop(.38, '#0b1a33');
    skyGrad.addColorStop(.72, '#173560');
    skyGrad.addColorStop(1, '#2a5384');

    // Étoiles
    const starCount = Math.round(Util.clamp((W * H) / 5200, 60, 240));
    stars = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: rnd() * W,
        y: rnd() * H * .62,
        r: .4 + rnd() * 1.3,
        p: rnd() * Math.PI * 2,
        s: .6 + rnd() * 1.6,
        warm: rnd() > .78
      });
    }

    // Collines (du fond vers l'avant)
    const defs = [
      { base: .64, a1: .035, f1: 1.6, a2: .018, f2: 3.9, top: '#8fa9d6', bottom: '#17315b', pines: 26, pineH: .05, pine: '#0d2540', depth: .25 },
      { base: .73, a1: .045, f1: 1.1, a2: .02, f2: 3.1, top: '#c3d3ec', bottom: '#142a52', pines: 18, pineH: .075, pine: '#0a1f33', depth: .55 },
      { base: .85, a1: .04, f1: .9, a2: .015, f2: 2.6, top: '#eef4ff', bottom: '#1d3a69', pines: 0, pineH: 0, pine: '#07172a', depth: 1 }
    ];
    hills = defs.map(function (d, i) {
      const p1 = rnd() * 6.28;
      const p2 = rnd() * 6.28;
      const layer = Object.assign({ p1: p1, p2: p2 }, d);
      layer.yAt = function (x) {
        const nx = x / W;
        return H * (layer.base + Math.sin(nx * layer.f1 * Math.PI * 2 + p1) * layer.a1 +
          Math.sin(nx * layer.f2 * Math.PI * 2 + p2) * layer.a2);
      };
      layer.trees = [];
      for (let k = 0; k < d.pines; k++) {
        const x = (k + rnd() * .9) / d.pines * (W + 80) - 40;
        layer.trees.push({ x: x, h: H * d.pineH * (.7 + rnd() * .7), light: rnd() > .72 });
      }
      layer.cabins = [];
      if (i === 1) {
        const n = W > 700 ? 3 : 2;
        for (let k = 0; k < n; k++) {
          layer.cabins.push({ x: W * (.12 + (k + rnd() * .5) / n * .76), p: rnd() * 6.28 });
        }
      }
      return layer;
    });

    // Neige
    const baseFlakes = Math.round(Util.clamp((W * H) / 7500, 70, 260));
    flakes = [];
    for (let i = 0; i < baseFlakes; i++) {
      const depth = rnd();
      const layer = depth < .5 ? 0 : (depth < .85 ? 1 : 2);
      flakes.push({
        x: rnd() * W,
        y: rnd() * H,
        layer: layer,
        r: layer === 0 ? .9 + rnd() * .8 : (layer === 1 ? 1.6 + rnd() * 1.1 : 2.8 + rnd() * 1.8),
        vy: layer === 0 ? 18 + rnd() * 14 : (layer === 1 ? 32 + rnd() * 22 : 58 + rnd() * 34),
        sway: 8 + rnd() * 24,
        p: rnd() * 6.28,
        a: layer === 0 ? .45 : (layer === 1 ? .7 : .85),
        idx: i / baseFlakes
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    if (!running) draw(0);
  }

  /* ---------- Dessin ---------- */
  function drawSky() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, rgbCss(sky.c[0]));
    g.addColorStop(.38, rgbCss(sky.c[1]));
    g.addColorStop(.72, rgbCss(sky.c[2]));
    g.addColorStop(1, rgbCss(sky.c[3]));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  /* Soleil : traverse le ciel de 6 h 30 à 19 h, rougeoie près de l'horizon */
  function drawSun() {
    const h = sky.hour;
    if (h < 6.4 || h > 19.2) return;
    const p = (h - 6.5) / 12.5;
    const lift = Math.sin(Math.PI * Util.clamp(p, 0, 1));
    const x = W * (.1 + .8 * p);
    const y = H * (.56 - .42 * lift);
    const r = Math.min(W, H) * .05;
    const warm = mixRgb([255, 120, 70], [255, 246, 205], Math.pow(lift, .6));
    const fade = Util.clamp(Math.min(h - 6.4, 19.2 - h) / .8, 0, 1) * (1 - force.k);

    ctx.save();
    ctx.globalAlpha = fade;
    const halo = ctx.createRadialGradient(x, y, r * .4, x, y, r * 9);
    halo.addColorStop(0, rgbCss(warm, .55));
    halo.addColorStop(.3, rgbCss(warm, .16));
    halo.addColorStop(1, rgbCss(warm, 0));
    ctx.fillStyle = halo;
    ctx.fillRect(x - r * 10, y - r * 10, r * 20, r * 20);

    ctx.fillStyle = rgbCss(mixRgb(warm, [255, 255, 255], .35));
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.2832);
    ctx.fill();
    ctx.restore();
  }

  /* Voile de teinte ambiante (rose au coucher, doré à 16 h…) */
  function drawAmbient() {
    if (sky.amb[3] < .005) return;
    ctx.fillStyle = rgbCss(sky.amb, sky.amb[3].toFixed(3));
    ctx.fillRect(0, 0, W, H);
  }

  function drawStars() {
    if (sky.night < .04) return;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const a = (.35 + .65 * (.5 + .5 * Math.sin(time * s.s + s.p))) * sky.night;
      ctx.globalAlpha = a;
      ctx.fillStyle = s.warm ? '#fde3a1' : '#e8f0ff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawMoon() {
    // La lune n'apparaît qu'au crépuscule avancé et la nuit
    const vis = Util.clamp((sky.night - .35) / .45, 0, 1);
    if (vis < .02) return;
    ctx.globalAlpha = vis;
    const r = Math.min(W, H) * .062;
    const x = W * (W > H ? .82 : .78);
    const y = H * .15;
    const halo = ctx.createRadialGradient(x, y, r * .6, x, y, r * 5.5);
    halo.addColorStop(0, 'rgba(253,227,161,.30)');
    halo.addColorStop(.35, 'rgba(180,205,255,.10)');
    halo.addColorStop(1, 'rgba(180,205,255,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - r * 6, y - r * 6, r * 12, r * 12);

    const body = ctx.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r);
    body.addColorStop(0, '#fffdf3');
    body.addColorStop(1, '#f1e3b8');
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.2832);
    ctx.fill();

    ctx.fillStyle = 'rgba(190,170,120,.22)';
    [[-.35, -.1, .22], [.25, .25, .16], [.1, -.4, .12], [-.1, .4, .1]].forEach(function (c) {
      ctx.beginPath();
      ctx.arc(x + c[0] * r, y + c[1] * r, c[2] * r, 0, 6.2832);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    return { x: x, y: y, r: r };
  }

  function drawAurora() {
    const strength = mood.cur.aurora * Math.max(0, (sky.night - .4) / .6);
    if (strength < .02) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const palette = [
      ['rgba(74,214,176,', .9],
      ['rgba(106,168,255,', .7],
      ['rgba(253,227,161,', .35]
    ];
    for (let k = 0; k < 3; k++) {
      const baseY = H * (.2 + k * .055);
      const thick = H * (.13 - k * .02);
      const step = Math.max(10, W / 70);
      const top = [];
      for (let x = -step; x <= W + step; x += step) {
        const y = baseY +
          Math.sin(x * .0038 + time * .22 + k * 2.1) * H * .05 +
          Math.sin(x * .0102 - time * .35 + k) * H * .018;
        top.push([x, y]);
      }
      const g = ctx.createLinearGradient(0, baseY - H * .08, 0, baseY + thick);
      g.addColorStop(0, palette[k][0] + '0)');
      g.addColorStop(.35, palette[k][0] + (.2 * palette[k][1] * strength).toFixed(3) + ')');
      g.addColorStop(1, palette[k][0] + '0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(top[0][0], top[0][1]);
      for (let i = 1; i < top.length; i++) ctx.lineTo(top[i][0], top[i][1]);
      for (let i = top.length - 1; i >= 0; i--) {
        const wob = Math.sin(top[i][0] * .006 + time * .5 + k) * thick * .25;
        ctx.lineTo(top[i][0], top[i][1] + thick + wob);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPine(x, baseY, h, color, light) {
    const w = h * .46;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, baseY - h);
    ctx.lineTo(x + w * .45, baseY - h * .62);
    ctx.lineTo(x + w * .22, baseY - h * .62);
    ctx.lineTo(x + w * .62, baseY - h * .3);
    ctx.lineTo(x + w * .3, baseY - h * .3);
    ctx.lineTo(x + w * .8, baseY);
    ctx.lineTo(x - w * .8, baseY);
    ctx.lineTo(x - w * .3, baseY - h * .3);
    ctx.lineTo(x - w * .62, baseY - h * .3);
    ctx.lineTo(x - w * .22, baseY - h * .62);
    ctx.lineTo(x - w * .45, baseY - h * .62);
    ctx.closePath();
    ctx.fill();
    // liseré de neige sur la pointe
    ctx.fillStyle = 'rgba(235,243,255,.55)';
    ctx.beginPath();
    ctx.moveTo(x, baseY - h);
    ctx.lineTo(x + w * .2, baseY - h * .78);
    ctx.lineTo(x - w * .2, baseY - h * .78);
    ctx.closePath();
    ctx.fill();
    if (light) {
      const flicker = .55 + .45 * Math.sin(time * 2.4 + x);
      ctx.fillStyle = 'rgba(253,227,161,' + (.35 + .5 * flicker).toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(x, baseY - h * .46, Math.max(1.2, h * .03), 0, 6.2832);
      ctx.fill();
    }
  }

  function drawHills() {
    for (let i = 0; i < hills.length; i++) {
      const L = hills[i];
      const shift = pointer.x * 22 * L.depth;
      // En journée les collines prennent un peu la couleur de l'horizon
      const dayK = (1 - sky.night) * .55;
      const g = ctx.createLinearGradient(0, H * (L.base - .08), 0, H);
      g.addColorStop(0, L.top);
      g.addColorStop(.18, rgbCss(mixRgb(hexRgb(L.bottom), sky.c[3], dayK)));
      g.addColorStop(1, rgbCss(mixRgb(hexRgb('#0a1730'), sky.c[2], dayK * .7)));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-60, H);
      for (let x = -60; x <= W + 60; x += 14) ctx.lineTo(x, L.yAt(x - shift));
      ctx.lineTo(W + 60, H);
      ctx.closePath();
      ctx.fill();

      // Reflet de lune sur la crête
      ctx.strokeStyle = 'rgba(255,255,255,' + (.14 + .1 * (1 - L.depth)).toFixed(2) + ')';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = -60; x <= W + 60; x += 14) {
        const y = L.yAt(x - shift);
        if (x === -60) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Sapins
      for (let k = 0; k < L.trees.length; k++) {
        const t = L.trees[k];
        const x = t.x + shift;
        drawPine(x, L.yAt(x - shift) + 3, t.h, L.pine, t.light);
      }

      // Petites cabanes éclairées
      for (let k = 0; k < L.cabins.length; k++) {
        const c = L.cabins[k];
        const x = c.x + shift;
        const y = L.yAt(x - shift) + 2;
        const s = Math.max(10, W * .014);
        ctx.fillStyle = '#0a1f33';
        ctx.fillRect(x - s, y - s * .9, s * 2, s * .9);
        ctx.beginPath();
        ctx.moveTo(x - s * 1.25, y - s * .9);
        ctx.lineTo(x, y - s * 1.9);
        ctx.lineTo(x + s * 1.25, y - s * .9);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(235,243,255,.7)';
        ctx.beginPath();
        ctx.moveTo(x - s * 1.25, y - s * .9);
        ctx.lineTo(x, y - s * 1.9);
        ctx.lineTo(x + s * .2, y - s * 1.7);
        ctx.lineTo(x - s * .6, y - s * .9);
        ctx.closePath();
        ctx.fill();
        const fl = .75 + .25 * Math.sin(time * 3 + c.p);
        ctx.fillStyle = 'rgba(253,200,100,' + fl.toFixed(2) + ')';
        ctx.fillRect(x - s * .35, y - s * .65, s * .7, s * .42);
        const wg = ctx.createRadialGradient(x, y - s * .45, 0, x, y - s * .45, s * 2.4);
        wg.addColorStop(0, 'rgba(253,200,100,.28)');
        wg.addColorStop(1, 'rgba(253,200,100,0)');
        ctx.fillStyle = wg;
        ctx.fillRect(x - s * 3, y - s * 3, s * 6, s * 6);
      }
    }
  }

  function drawFlakes(layerFilter) {
    const density = Util.clamp(mood.cur.snow, 0, 1.4);
    const limit = Math.floor(flakes.length * Math.min(1, density));
    for (let i = 0; i < limit; i++) {
      const f = flakes[i];
      if (f.layer !== layerFilter) continue;
      ctx.globalAlpha = f.a;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      ctx.fill();
      if (f.layer === 2) {
        ctx.globalAlpha = f.a * .25;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 2.1, 0, 6.2832);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function updateFlakes(dt) {
    const wind = mood.cur.wind;
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.vy * dt;
      f.x += (Math.sin(time * .8 + f.p) * f.sway * .5 + wind * (f.layer + 1) * .5) * dt;
      if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
      if (f.x > W + 10) f.x = -10;
      if (f.x < -10) f.x = W + 10;
    }
  }

  /* ---------- Étoile filante ---------- */
  function updateShooting(dt) {
    nextShoot -= dt;
    if (!shooting && nextShoot <= 0 && sky.night > .6) {
      const fromLeft = Math.random() > .5;
      shooting = {
        x: fromLeft ? Util.rand(0, W * .5) : Util.rand(W * .5, W),
        y: Util.rand(H * .04, H * .28),
        vx: (fromLeft ? 1 : -1) * Util.rand(520, 780),
        vy: Util.rand(140, 260),
        life: 0, max: Util.rand(.7, 1.2)
      };
      nextShoot = Util.rand(7, 15);
    }
    if (shooting) {
      shooting.life += dt;
      shooting.x += shooting.vx * dt;
      shooting.y += shooting.vy * dt;
      if (shooting.life > shooting.max) shooting = null;
    }
  }

  function drawShooting() {
    if (!shooting) return;
    const k = 1 - shooting.life / shooting.max;
    const len = 110;
    const nx = shooting.vx / Math.hypot(shooting.vx, shooting.vy);
    const ny = shooting.vy / Math.hypot(shooting.vx, shooting.vy);
    const g = ctx.createLinearGradient(shooting.x, shooting.y, shooting.x - nx * len, shooting.y - ny * len);
    g.addColorStop(0, 'rgba(255,255,255,' + k.toFixed(2) + ')');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(shooting.x, shooting.y);
    ctx.lineTo(shooting.x - nx * len, shooting.y - ny * len);
    ctx.stroke();
  }

  /* ---------- Traîneau du Père Noël ---------- */
  function updateSleigh(dt) {
    nextSleigh -= dt;
    if (!sleigh && nextSleigh <= 0 && sky.night > .4) {
      const dir = Math.random() > .5 ? 1 : -1;
      sleigh = {
        dir: dir,
        x: dir === 1 ? -200 : W + 200,
        baseY: H * Util.rand(.14, .3),
        speed: Util.rand(W * .05, W * .075) + 40,
        trail: []
      };
      nextSleigh = Util.rand(40, 70);
    }
    if (sleigh) {
      sleigh.x += sleigh.dir * sleigh.speed * dt;
      const y = sleigh.baseY + Math.sin(time * 1.2) * 10;
      sleigh.y = y;
      if (Math.random() < .55) {
        sleigh.trail.push({ x: sleigh.x - sleigh.dir * 20, y: y + Util.rand(-4, 14), life: 1 });
      }
      for (let i = sleigh.trail.length - 1; i >= 0; i--) {
        sleigh.trail[i].life -= dt * .8;
        if (sleigh.trail[i].life <= 0) sleigh.trail.splice(i, 1);
      }
      if ((sleigh.dir === 1 && sleigh.x > W + 240) || (sleigh.dir === -1 && sleigh.x < -240)) sleigh = null;
    }
  }

  function drawDeer(x, y, phase) {
    const lift = Math.sin(time * 6 + phase) * 2;
    ctx.beginPath();
    ctx.ellipse(x, y + lift, 11, 5, -.1, 0, 6.2832);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 8, y - 2 + lift);
    ctx.lineTo(x + 14, y - 10 + lift);
    ctx.lineTo(x + 17, y - 8 + lift);
    ctx.lineTo(x + 11, y + 2 + lift);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + 17, y - 10 + lift, 4.2, 2.8, .3, 0, 6.2832);
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + 15, y - 12 + lift); ctx.lineTo(x + 12, y - 21 + lift);
    ctx.moveTo(x + 12, y - 21 + lift); ctx.lineTo(x + 8, y - 24 + lift);
    ctx.moveTo(x + 12, y - 21 + lift); ctx.lineTo(x + 15, y - 25 + lift);
    ctx.stroke();
    const sw = Math.sin(time * 6 + phase) * 5;
    ctx.beginPath();
    ctx.moveTo(x + 7, y + 3 + lift); ctx.lineTo(x + 13 + sw, y + 10);
    ctx.moveTo(x + 4, y + 3 + lift); ctx.lineTo(x + 9 - sw, y + 11);
    ctx.moveTo(x - 7, y + 3 + lift); ctx.lineTo(x - 12 - sw, y + 10);
    ctx.moveTo(x - 4, y + 3 + lift); ctx.lineTo(x - 7 + sw, y + 11);
    ctx.stroke();
  }

  function drawSleigh() {
    if (!sleigh) return;
    // Traînée d'étincelles
    for (let i = 0; i < sleigh.trail.length; i++) {
      const p = sleigh.trail[i];
      ctx.globalAlpha = Math.max(0, p.life) * .85;
      ctx.fillStyle = '#fde3a1';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1 + p.life * 1.6, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const s = Util.clamp(W / 900, .6, 1.25);
    ctx.save();
    ctx.translate(sleigh.x, sleigh.y);
    ctx.scale(sleigh.dir * s, s);
    ctx.fillStyle = '#071326';
    ctx.strokeStyle = '#071326';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    drawDeer(-6, 0, 0);
    drawDeer(26, -3, 1.4);
    drawDeer(58, 0, 2.8);

    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(70, 0); ctx.lineTo(96, 4);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(94, -4);
    ctx.lineTo(96, 8);
    ctx.quadraticCurveTo(98, 14, 108, 14);
    ctx.lineTo(136, 14);
    ctx.quadraticCurveTo(146, 12, 148, 2);
    ctx.lineTo(148, -6);
    ctx.lineTo(136, -2);
    ctx.lineTo(110, -2);
    ctx.closePath();
    ctx.fill();

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(92, 20); ctx.lineTo(148, 20);
    ctx.quadraticCurveTo(156, 20, 154, 12);
    ctx.moveTo(100, 14); ctx.lineTo(100, 20);
    ctx.moveTo(138, 14); ctx.lineTo(138, 20);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(138, -9, 6, 0, 6.2832);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(120, -8, 3.2, 0, 6.2832);
    ctx.fill();
    ctx.fillRect(116, -6, 9, 8);

    ctx.fillStyle = '#c9302a';
    ctx.beginPath();
    ctx.moveTo(116.5, -10);
    ctx.lineTo(120, -17);
    ctx.lineTo(123.5, -10);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* ---------- Halo chaud lors d'une ouverture ---------- */
  function drawGlow() {
    if (glow < .01) return;
    const g = ctx.createRadialGradient(W / 2, H * .55, 0, W / 2, H * .55, Math.max(W, H) * .6);
    g.addColorStop(0, 'rgba(253,227,161,' + (.28 * glow).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(253,227,161,0)');
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  /* ---------- Boucle ---------- */
  function draw(dt) {
    updateSky();
    drawSky();
    drawStars();
    drawAurora();
    drawSun();
    drawMoon();
    drawShooting();
    drawSleigh();
    drawFlakes(0);
    drawHills();
    drawAmbient();
    drawFlakes(1);
    drawFlakes(2);
    drawGlow();
  }

  function tick(ts) {
    if (!running) return;
    const dt = Math.min(.05, (ts - lastTs) / 1000 || 0);
    lastTs = ts;
    time += dt;

    ['snow', 'aurora', 'wind'].forEach(function (k) {
      mood.cur[k] += (mood.target[k] - mood.cur[k]) * Math.min(1, dt * 1.6);
    });
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
    glow = Math.max(0, glow - dt * .7);
    force.k += (force.target - force.k) * Math.min(1, dt * 1.8);
    if (Math.abs(force.target - force.k) < .003) force.k = force.target;

    updateFlakes(dt);
    updateShooting(dt);
    updateSleigh(dt);
    draw(dt);
    requestAnimationFrame(tick);
  }

  function start() {
    if (running) return;
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(tick);
  }

  function stop() { running = false; }

  /* ---------- API publique ---------- */
  const Background = {
    init(el) {
      canvas = el;
      ctx = canvas.getContext('2d', { alpha: false });
      resize();
      window.addEventListener('resize', Util.debounce(resize, 120));
      window.addEventListener('pointermove', function (e) {
        pointer.tx = (e.clientX / Math.max(1, W)) * 2 - 1;
      }, { passive: true });
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) stop(); else if (!Util.prefersReducedMotion()) start();
      });
      if (Util.prefersReducedMotion()) {
        time = 3;
        draw(0);
      } else {
        start();
      }
    },

    setMood(name) {
      const m = MOODS[name] || MOODS.home;
      mood.target.snow = m.snow;
      mood.target.aurora = m.aurora;
      mood.target.wind = m.wind;
    },

    /** Fait glisser le ciel vers la nuit (true) ou le rend à l'heure réelle (false) */
    forceNight(on) {
      force.target = on ? 1 : 0;
      if (Util.prefersReducedMotion()) { force.k = force.target; draw(0); }
    },

    /** 'night' | 'morning' | 'day' | 'golden' | 'sunset' | 'dusk' */
    phase() { return sky.phase; },

    /** Éclaire brièvement le décor (ouverture d'une case) */
    pulse(strength) { glow = Math.min(1.4, glow + (strength || 1)); }
  };

  window.AventBackground = Background;
})();
