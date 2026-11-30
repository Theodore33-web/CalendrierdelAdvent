/* ==========================================================
   AUDIO — mélodies de Noël synthétisées (Web Audio, aucun fichier)
   Timbre « boîte à musique » : sinus + harmonique douce + écho.
   Morceaux du domaine public : Douce nuit, Vive le vent.
   ========================================================== */
(function () {
  'use strict';

  const NOTE_INDEX = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };

  function freq(name) {
    const m = /^([A-G]#?)(\d)$/.exec(name);
    if (!m) return 440;
    const semis = NOTE_INDEX[m[1]] + (parseInt(m[2], 10) - 4) * 12 - 9; // A4 = 440
    return 440 * Math.pow(2, semis / 12);
  }

  /* ----- Partitions : [note, durée en temps] ----- */
  const SILENT_NIGHT = {
    title: 'Douce nuit', bpm: 60, gap: 0.04,
    notes: [
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['B4', 3],
      ['C5', 2], ['C5', 1], ['G4', 3],
      ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1],
      ['C5', 3], ['E5', 3],
      ['C5', 1.5], ['G4', 1], ['E4', 1.5], ['G4', 1], ['F4', 0.5], ['D4', 1],
      ['C4', 4]
    ],
    bass: [
      ['C3', 3], ['C3', 3], ['G2', 3], ['C3', 3], ['F2', 3], ['C3', 3],
      ['F2', 3], ['C3', 3], ['G2', 3], ['C3', 3], ['G2', 3], ['C3', 4]
    ]
  };

  const JINGLE = {
    title: 'Vive le vent', bpm: 132, gap: 0.05,
    notes: [
      ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['G4', 1], ['C4', 1.5], ['D4', 0.5], ['E4', 4],
      ['F4', 1], ['F4', 1], ['F4', 1.5], ['F4', 0.5],
      ['F4', 1], ['E4', 1], ['E4', 1], ['E4', 0.5], ['E4', 0.5],
      ['E4', 1], ['D4', 1], ['D4', 1], ['E4', 1], ['D4', 2], ['G4', 2],
      ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['G4', 1], ['C4', 1.5], ['D4', 0.5], ['E4', 4],
      ['F4', 1], ['F4', 1], ['F4', 1], ['F4', 1],
      ['F4', 1], ['E4', 1], ['E4', 1], ['E4', 0.5], ['E4', 0.5],
      ['G4', 1], ['G4', 1], ['F4', 1], ['D4', 1], ['C4', 4]
    ],
    bass: [
      ['C3', 4], ['C3', 4], ['C3', 4], ['F2', 4], ['C3', 4], ['G2', 4],
      ['C3', 4], ['C3', 4], ['C3', 4], ['F2', 4], ['C3', 4], ['G2', 2], ['C3', 2]
    ]
  };

  const PLAYLIST = [SILENT_NIGHT, JINGLE];

  /* ----- État ----- */
  let ctx = null;
  let master = null;
  let delaySend = null;
  let wanted = false;       // l'utilisateur veut de la musique
  let playing = false;
  let trackIndex = 0;
  let loopTimer = null;
  let busFresh = false;
  let bellToken = 0;
  let stopToken = 0;
  const listeners = [];

  function ensureContext() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    buildBus();
    return ctx;
  }

  /** Circuit de sortie neuf (gain principal + écho) : un par session de musique,
      ainsi les notes d'une session coupée ne reviennent jamais sur la suivante. */
  function buildBus() {
    busFresh = true;
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // Écho doux (réverbération simplifiée)
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.28;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.32;
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 2600;
    delaySend = ctx.createGain();
    delaySend.gain.value = 0.35;

    delaySend.connect(delay);
    delay.connect(tone);
    tone.connect(feedback);
    feedback.connect(delay);
    tone.connect(master);
  }

  /** Une note de boîte à musique */
  function voice(f, start, dur, vol, opts) {
    const o = opts || {};
    const g = ctx.createGain();
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = o.type || 'sine';
    osc2.type = 'triangle';
    osc1.frequency.value = f;
    osc2.frequency.value = f * 2;

    const g2 = ctx.createGain();
    g2.gain.value = 0.22;

    const attack = o.attack || 0.012;
    const release = o.release || Math.min(1.6, dur * 1.4 + 0.5);

    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol, start + attack);
    g.gain.exponentialRampToValueAtTime(vol * 0.35, start + Math.min(dur, 0.5));
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur + release);

    osc1.connect(g);
    osc2.connect(g2);
    g2.connect(g);
    g.connect(master);
    g.connect(delaySend);

    osc1.start(start);
    osc2.start(start);
    const end = start + dur + release + 0.05;
    osc1.stop(end);
    osc2.stop(end);
  }

  /** Planifie une partition entière, retourne sa durée en secondes */
  function scheduleTrack(track, t0) {
    const beat = 60 / track.bpm;
    let t = t0;
    track.notes.forEach(function (n) {
      const d = n[1] * beat;
      voice(freq(n[0]), t, Math.max(0.12, d - track.gap), 0.2);
      t += d;
    });
    const total = t - t0;

    // Basse douce
    let tb = t0;
    track.bass.forEach(function (n) {
      const d = n[1] * beat;
      voice(freq(n[0]), tb, d * 0.9, 0.09, { type: 'sine', attack: 0.04, release: 0.9 });
      tb += d;
    });
    return total;
  }

  function fade(to, seconds) {
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(to, now + seconds);
  }

  function notify() {
    listeners.forEach(function (fn) { try { fn(wanted && playing); } catch (e) { /* ignore */ } });
  }

  function playNext(token) {
    if (token !== stopToken || !wanted) return;
    const track = PLAYLIST[trackIndex % PLAYLIST.length];
    trackIndex++;
    const start = ctx.currentTime + 0.15;
    const dur = scheduleTrack(track, start);
    // Pause entre deux morceaux
    loopTimer = setTimeout(function () { playNext(token); }, (dur + 2.8) * 1000);
  }

  const Audio = {
    isOn() { return wanted && playing; },
    isSupported() { return !!(window.AudioContext || window.webkitAudioContext); },

    onChange(fn) { listeners.push(fn); },

    /** Démarre la musique (à appeler après un geste utilisateur) */
    start() {
      if (!ensureContext()) return false;
      wanted = true;
      const go = function () {
        if (playing) { fade(window.AventData.CONFIG.volume, 0.8); notify(); return; }
        playing = true;
        stopToken++;
        if (!busFresh) buildBus();
        busFresh = false;
        fade(window.AventData.CONFIG.volume, 1.6);
        playNext(stopToken);
        notify();
      };
      if (ctx.state === 'suspended') ctx.resume().then(go).catch(go);
      else go();
      return true;
    },

    /** Coupe la musique en douceur */
    stop() {
      wanted = false;
      playing = false;
      stopToken++;
      clearTimeout(loopTimer);
      if (ctx && master) {
        fade(0, 0.5);
        const old = master;
        // Le circuit coupé emporte avec lui toutes les notes déjà programmées
        setTimeout(function () { try { old.disconnect(); } catch (e) { /* ignore */ } }, 700);
      }
      notify();
    },

    toggle() {
      if (Audio.isOn()) Audio.stop(); else Audio.start();
      return wanted;
    },

    /* ----- Petits effets sonores ----- */
    /** Carillon à l'ouverture d'une case */
    chime() {
      if (!ctx || !wanted) return;
      const t = ctx.currentTime + 0.02;
      ['E5', 'G5', 'C6', 'E6'].forEach(function (n, i) {
        voice(freq(n), t + i * 0.09, 0.2, 0.16, { release: 1.2 });
      });
    },

    /** Son doux d'un cadeau qu'on déballe */
    gift() {
      if (!ctx || !wanted) return;
      const t = ctx.currentTime + 0.02;
      ['C5', 'E5', 'G5', 'C6', 'G5', 'E6', 'G6'].forEach(function (n, i) {
        voice(freq(n), t + i * 0.07, 0.15, 0.14, { release: 1.0 });
      });
    },

    /** « Toc » discret quand la case est verrouillée */
    locked() {
      if (!ctx || !wanted) return;
      const t = ctx.currentTime + 0.01;
      voice(freq('A3'), t, 0.1, 0.12, { type: 'triangle', release: 0.25 });
      voice(freq('E3'), t + 0.1, 0.12, 0.1, { type: 'triangle', release: 0.3 });
    },

    /** Fanfare du finale */
    finale() {
      if (!ctx || !wanted) return;
      const t = ctx.currentTime + 0.05;
      const seq = [['C5', 0], ['E5', 0.14], ['G5', 0.28], ['C6', 0.42], ['E6', 0.7], ['G5', 0.7], ['C5', 0.7], ['C6', 1.05], ['G6', 1.05]];
      seq.forEach(function (s) { voice(freq(s[0]), t + s[1], 0.5, 0.15, { release: 1.8 }); });
    },

    /* ----- Effets du feu d'artifice (indépendants de la musique) ----- */
    /** Prépare le son (à appeler après un clic) */
    unlock() {
      if (!ensureContext()) return false;
      if (ctx.state === 'suspended') ctx.resume().catch(function () { /* ignore */ });
      return true;
    },

    /** Bip de décompte */
    blip(f) {
      if (!sfxReady()) return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f || 880;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.3);
    },

    /** Clochettes du traîneau : grappes rythmées, volume en cloche et
        panoramique qui suivent le passage (dir : 1 = gauche→droite, -1 = inverse) */
    bells(seconds, dir) {
      if (!sfxReady()) return false;
      const total = Math.max(4, seconds || 20);
      const d = dir < 0 ? -1 : 1;
      const t0 = ctx.currentTime + 0.05;
      const token = ++bellToken;
      let t = 0;
      (function pump() {
        if (token !== bellToken || !ctx) return;
        const horizon = ctx.currentTime - t0 + 3; // programme 3 s à l'avance
        while (t < total && t < horizon) {
          const p = t / total;
          const swell = Math.pow(Math.sin(Math.PI * Util.clamp(p, 0, 1)), 0.9);
          const vol = 0.012 + 0.085 * swell;
          const pan = Util.clamp((p * 2 - 1) * 0.85 * d, -1, 1);
          const hits = 3 + Math.floor(Math.random() * 3);
          for (let h = 0; h < hits; h++) {
            bellStrike(t0 + t + h * (0.07 + Math.random() * 0.03), vol * (0.7 + Math.random() * 0.5), 1100 + Math.random() * 800, pan);
          }
          t += 0.5 + Math.random() * 0.12;
        }
        if (t < total) setTimeout(pump, 1000);
      })();
      return true;
    },

    /** Interrompt les clochettes en cours */
    stopBells() { bellToken++; },

    /** Sifflement de la fusée */
    launch() {
      if (!sfxReady()) return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(380, t);
      o.frequency.exponentialRampToValueAtTime(1500, t + 0.8);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1800;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + 0.1);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
      o.connect(lp); lp.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.9);
    },

    /** Détonation + pétillement (size : 0 à 1,3) */
    boom(size) {
      if (!sfxReady()) return;
      const s = Util.clamp(size || .7, .2, 1.3);
      const t = ctx.currentTime;

      // Souffle
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1400, t);
      lp.frequency.exponentialRampToValueAtTime(120, t + 0.7);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.34 * s, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      src.connect(lp); lp.connect(g); g.connect(ctx.destination);
      src.start(t, Math.random() * 0.4); src.stop(t + 1);

      // Coup grave
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(110, t);
      o.frequency.exponentialRampToValueAtTime(38, t + 0.45);
      og.gain.setValueAtTime(0.0001, t);
      og.gain.exponentialRampToValueAtTime(0.3 * s, t + 0.01);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      o.connect(og); og.connect(ctx.destination);
      o.start(t); o.stop(t + 0.6);

      // Pétillements
      for (let i = 0; i < 6; i++) {
        const ct = t + 0.15 + Math.random() * 0.9;
        const cs = ctx.createBufferSource();
        cs.buffer = noiseBuffer();
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 3200 + Math.random() * 2500;
        const cg = ctx.createGain();
        cg.gain.setValueAtTime(0.0001, ct);
        cg.gain.exponentialRampToValueAtTime(0.05 * s, ct + 0.004);
        cg.gain.exponentialRampToValueAtTime(0.0001, ct + 0.05);
        cs.connect(hp); hp.connect(cg); cg.connect(ctx.destination);
        cs.start(ct, Math.random()); cs.stop(ct + 0.06);
      }
    }
  };

  /** Un coup de clochette : fondamentale + deux harmoniques inharmoniques */
  function bellStrike(t, vol, f, pan) {
    const out = ctx.createGain();
    if (ctx.createStereoPanner) {
      const sp = ctx.createStereoPanner();
      sp.pan.value = pan;
      out.connect(sp);
      sp.connect(ctx.destination);
    } else {
      out.connect(ctx.destination);
    }
    [[1, 1, 0.55], [2.76, 0.5, 0.35], [5.4, 0.22, 0.2]].forEach(function (part) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f * part[0];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol * part[1], t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + part[2]);
      o.connect(g);
      g.connect(out);
      o.start(t);
      o.stop(t + part[2] + 0.05);
    });
  }

  /* Les effets jouent sauf si l'utilisateur a coupé le son */
  let noiseBuf = null;
  function noiseBuffer() {
    if (noiseBuf) return noiseBuf;
    const len = Math.floor(ctx.sampleRate * 1.6);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return noiseBuf;
  }
  function sfxReady() {
    if (!ctx || ctx.state !== 'running') return false;
    return !(window.AventStorage && window.AventStorage.getMusicPref() === false);
  }

  window.AventAudio = Audio;
})();
