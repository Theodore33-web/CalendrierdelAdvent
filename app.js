/* ==========================================================
   APPLICATION — orchestration : écrans, musique, cases, feu d'artifice
   Paramètres d'URL utiles pour tester :
     ?date=2026-12-12   simule une date
     ?hour=18           simule l'heure (dégradé du ciel)
     ?reset=1           efface les cases et cadeaux sauvegardés
   ========================================================== */
(function () {
  'use strict';

  const D = window.AventData;
  const Dates = window.AventDates;
  const Store = window.AventStorage;

  let screen = 'home';
  let busy = false;
  let lastDay = -1;

  const $ = Util.$;

  /* ---------- Écrans ---------- */
  function showScreen(name) {
    screen = name;
    $('#screen-home').classList.toggle('is-active', name === 'home');
    $('#screen-calendar').classList.toggle('is-active', name === 'calendar');
    $('#fw-wrap').classList.toggle('is-hidden', name !== 'home');
    window.AventBackground.setMood(name === 'home' ? 'home' : 'calendar');
    if (name === 'calendar') refreshCalendarTexts();
    if (name === 'home') refreshHome();
  }

  /* ---------- Textes dynamiques ---------- */
  function refreshHome() {
    $('#home-year').textContent = String(D.CONFIG.year);
    $('#home-status').innerHTML = Dates.homeStatus();
  }

  function refreshCalendarTexts() {
    $('#cal-sub').textContent = Dates.calendarSub();
    $('#cal-hint').textContent = hintText();
  }

  function hintText() {
    const cur = Dates.currentDay();
    const opened = Store.getOpened();
    if (cur === 0) return 'Le calendrier s\'ouvre le 1er décembre. Reviens bientôt !';
    const waiting = [];
    for (let d = 1; d <= Math.min(cur, 24); d++) if (opened.indexOf(d) === -1) waiting.push(d);
    if (opened.length >= 24) return 'Bravo, les 24 cases sont ouvertes ! Joyeux Noël.';
    if (waiting.length === 0) return 'Tu es à jour. Reviens demain pour une nouvelle surprise !';
    if (cur <= 24 && waiting.indexOf(cur) !== -1) return 'Touche la case ' + cur + ' : une surprise t\'attend.';
    return 'Il te reste des cases à ouvrir. Touche-les !';
  }

  /* ---------- Bouton feu d'artifice ---------- */
  function refreshFireworksButton() {
    const btn = $('#btn-fireworks');
    const label = $('#fw-label');
    if (!btn.firstChild) btn.innerHTML = window.Icons.render('feu');
    const eve = Dates.isNewYearsEve();
    const days = Dates.daysUntilNewYearsEve();
    btn.classList.toggle('is-ready', eve);
    btn.setAttribute('aria-disabled', eve ? 'false' : 'true');
    if (eve) {
      label.textContent = 'Lancer !';
      btn.setAttribute('aria-label', 'Lancer le feu d\'artifice');
    } else if (days > 0) {
      label.textContent = 'Le 31 déc. · J-' + days;
      btn.setAttribute('aria-label', 'Feu d\'artifice disponible le 31 décembre, dans ' + Util.plural(days, 'jour', 'jours'));
    } else {
      label.textContent = 'À l\'an prochain';
      btn.setAttribute('aria-label', 'Feu d\'artifice terminé pour cette année');
    }
  }

  function onFireworksClick() {
    if (window.AventFireworks.isRunning()) return;
    if (!Dates.isNewYearsEve()) {
      const days = Dates.daysUntilNewYearsEve();
      Util.toast(days > 0
        ? 'Le feu d\'artifice se lance le 31 décembre (dans ' + Util.plural(days, 'jour', 'jours') + ').'
        : 'Le feu d\'artifice de cette année est terminé. Rendez-vous le 31 décembre prochain !');
      window.AventAudio.locked();
      return;
    }
    $('#fw-wrap').classList.add('is-hidden');
    window.AventFireworks.start(function () {
      if (screen === 'home') $('#fw-wrap').classList.remove('is-hidden');
    });
  }

  /* ---------- Cases ---------- */
  function onCase(day) {
    if (busy) return;
    const already = Store.isOpened(day);
    if (!already && !Dates.canOpen(day)) {
      window.AventHouse.shake(day);
      window.AventAudio.locked();
      Util.vibrate(40);
      Util.toast(Dates.lockedMessage(day));
      return;
    }
    if (day === 24) openChristmasEve(already);
    else openDay(day, already);
  }

  function openDay(day, already) {
    busy = true;
    const el = window.AventHouse.getCase(day);
    const item = D.DAYS[day - 1];

    const run = function () {
      return window.AventModal.day.open(item, {
        onOpen: function () { window.AventAudio.chime(); },
        onClose: function () {
          busy = false;
          refreshCalendarTexts();
          window.AventHouse.refresh();
          checkAllOpened();
        }
      });
    };

    if (already) { run().catch(function () { busy = false; }); return; }

    Store.markOpened(day);
    const c = window.AventFX.centerOf(el);
    window.AventFX.sparkles(c.x, c.y, 16);
    window.AventBackground.pulse(.9);
    window.AventHouse.playOpen(day).then(run).catch(function () { busy = false; });
  }

  function openChristmasEve(already) {
    busy = true;
    const el = window.AventHouse.getCase(24);
    const after = function () {
      return window.AventTree.open(function () {
        busy = false;
        window.AventHouse.refresh();
        refreshCalendarTexts();
      });
    };
    if (already) { after(); return; }

    Store.markOpened(24);
    const c = window.AventFX.centerOf(el);
    window.AventFX.sparkles(c.x, c.y, 24);
    window.AventFX.confetti(c.x, c.y, 40);
    window.AventAudio.chime();
    window.AventBackground.pulse(1.3);
    window.AventHouse.playOpen(24).then(function () { return Util.wait(350); }).then(after)
      .catch(function () { busy = false; });
  }

  function checkAllOpened() {
    if (Store.countOpened() >= 24) Util.toast('Les 24 cases sont ouvertes. Joyeux Noël !', 3400);
  }

  /* ---------- Musique ---------- */
  function syncSoundButton(on) {
    const b = $('#btn-sound');
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  function initSound() {
    const btn = $('#btn-sound');
    if (!window.AventAudio.isSupported()) { btn.hidden = true; return; }
    window.AventAudio.onChange(syncSoundButton);
    btn.addEventListener('click', function () {
      const on = window.AventAudio.toggle();
      Store.setMusicPref(on);
      Util.toast(on ? 'Musique activée' : 'Musique coupée', 1400);
    });
  }

  function startMusicIfWanted() {
    if (!window.AventAudio.isSupported()) return;
    if (window.AventAudio.isOn()) return;
    if (Store.getMusicPref() === false) return;
    if (D.CONFIG.musicDefault) window.AventAudio.start();
  }

  /* ---------- Logo ---------- */
  function initLogo() {
    const img = $('#logo');
    img.addEventListener('error', function () {
      const wrap = img.parentNode;
      const fallback = Util.el('div', { class: 'logo', html: window.Icons.render('sapin') });
      wrap.replaceChild(fallback, img);
    }, { once: true });
  }

  /* ---------- Horloge : passage à minuit, retour sur l'onglet ---------- */
  function tickClock() {
    const cur = Dates.currentDay();
    if (lastDay !== -1 && cur !== lastDay) {
      window.AventHouse.refresh();
      refreshHome();
      refreshCalendarTexts();
      if (cur >= 1 && cur <= 24) Util.toast('Une nouvelle case est disponible !', 3200);
    }
    lastDay = cur;
    refreshFireworksButton();
  }

  /* ---------- Démarrage ---------- */
  function init() {
    try {
      if (new URLSearchParams(window.location.search).get('reset') === '1') Store.reset();
    } catch (e) { /* ignore */ }

    window.AventBackground.init($('#bg-canvas'));
    window.AventBackground.setMood('home');
    window.AventGarland.init($('#garland'));
    window.AventFireworks.init();
    window.AventSanta.init();
    window.AventHouse.build(onCase);
    window.AventTree.init();

    initLogo();
    initSound();

    $('#btn-enter').addEventListener('click', function () {
      startMusicIfWanted();
      showScreen('calendar');
    });
    $('#btn-back').addEventListener('click', function () { showScreen('home'); });
    $('#btn-fireworks').addEventListener('click', onFireworksClick);

    lastDay = Dates.currentDay();
    refreshHome();
    refreshFireworksButton();
    $('#fw-wrap').classList.remove('is-hidden');

    setInterval(tickClock, 30000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) tickClock();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
