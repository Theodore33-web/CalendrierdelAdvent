/* ==========================================================
   STOCKAGE — localStorage (cases ouvertes, cadeaux, préférences)
   Tout est protégé : si le stockage est indisponible (navigation
   privée, quota…), l'appli fonctionne en mémoire.
   ========================================================== */
(function () {
  'use strict';

  const cfg = window.AventData.CONFIG;
  const KEY_PREFIX = cfg.storagePrefix + ':' + cfg.year + ':';

  const KEYS = {
    opened: KEY_PREFIX + 'opened',   // [1, 2, 5…]
    gifts: KEY_PREFIX + 'gifts',     // ['ours', 'gui'…]
    finale: KEY_PREFIX + 'finale',   // '1' une fois le finale vu
    music: cfg.storagePrefix + ':music' // préférence commune à toutes les années
  };

  // Repli en mémoire
  const memory = {};
  let storageOk = true;

  function probe() {
    try {
      const k = '__avent_probe__';
      window.localStorage.setItem(k, '1');
      window.localStorage.removeItem(k);
    } catch (e) {
      storageOk = false;
    }
  }
  probe();

  function read(key) {
    if (!storageOk) return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : null;
    try { return window.localStorage.getItem(key); } catch (e) { return memory[key] || null; }
  }

  function write(key, value) {
    memory[key] = value;
    if (!storageOk) return;
    try { window.localStorage.setItem(key, value); } catch (e) { storageOk = false; }
  }

  function remove(key) {
    delete memory[key];
    if (!storageOk) return;
    try { window.localStorage.removeItem(key); } catch (e) { /* ignore */ }
  }

  function readList(key) {
    const raw = read(key);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeList(key, list) {
    write(key, JSON.stringify(list));
  }

  const Storage = {
    available() { return storageOk; },

    /* ----- Cases ----- */
    getOpened() {
      return readList(KEYS.opened)
        .map(Number)
        .filter(function (n) { return n >= 1 && n <= 24; });
    },
    isOpened(day) { return Storage.getOpened().indexOf(day) !== -1; },
    markOpened(day) {
      const list = Storage.getOpened();
      if (list.indexOf(day) === -1) {
        list.push(day);
        list.sort(function (a, b) { return a - b; });
        writeList(KEYS.opened, list);
      }
      return list.length;
    },
    countOpened() { return Storage.getOpened().length; },

    /* ----- Cadeaux du sapin ----- */
    getGifts() { return readList(KEYS.gifts).map(String); },
    isGiftOpened(id) { return Storage.getGifts().indexOf(id) !== -1; },
    markGiftOpened(id) {
      const list = Storage.getGifts();
      if (list.indexOf(id) === -1) {
        list.push(id);
        writeList(KEYS.gifts, list);
      }
      return list.length;
    },

    /* ----- Finale ----- */
    isFinaleSeen() { return read(KEYS.finale) === '1'; },
    markFinaleSeen() { write(KEYS.finale, '1'); },

    /* ----- Musique ----- */
    getMusicPref() {
      const v = read(KEYS.music);
      if (v === null) return null;
      return v === '1';
    },
    setMusicPref(on) { write(KEYS.music, on ? '1' : '0'); },

    /* ----- Remise à zéro (utile pour les tests) ----- */
    reset() {
      remove(KEYS.opened);
      remove(KEYS.gifts);
      remove(KEYS.finale);
    }
  };

  window.AventStorage = Storage;
})();
