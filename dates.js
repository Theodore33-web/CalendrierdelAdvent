/* ==========================================================
   DATES — règle d'ouverture des cases (date JavaScript)
   - Avant le 1er décembre : tout est verrouillé
   - Du 1er au 24 décembre : la case N s'ouvre à partir du N décembre
   - Après le 24 décembre : tout est ouvrable
   Pour tester : ajouter ?date=2026-12-12 à l'adresse de la page.
   ========================================================== */
(function () {
  'use strict';

  const year = window.AventData.CONFIG.year;

  const MONTHS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet',
    'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const DAYS_FR = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

  /** Date simulée via l'URL (?date=AAAA-MM-JJ), sinon date réelle. */
  function parseOverride() {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get('date');
      if (!raw) return null;
      const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(raw.trim());
      if (!m) return null;
      const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
      return isNaN(d.getTime()) ? null : d;
    } catch (e) {
      return null;
    }
  }

  const override = parseOverride();

  const Dates = {
    year: year,
    isSimulated() { return override !== null; },

    now() { return override ? new Date(override.getTime()) : new Date(); },

    /** Début de l'Avent (1er décembre à 00:00) */
    adventStart() { return new Date(year, 11, 1, 0, 0, 0, 0); },
    /** Fin de la période (25 décembre à 00:00) */
    adventEnd() { return new Date(year, 11, 25, 0, 0, 0, 0); },

    /** 0 = avant l'Avent, 1-24 = jour courant dans l'Avent, 25 = après le 24 */
    currentDay() {
      const now = Dates.now();
      if (now < Dates.adventStart()) return 0;
      if (now >= Dates.adventEnd()) return 25;
      return now.getDate();
    },

    /** La case est-elle ouvrable ? */
    canOpen(day) {
      return day <= Dates.currentDay();
    },

    /** 'locked' | 'today' | 'past' */
    state(day) {
      const cur = Dates.currentDay();
      if (day > cur) return 'locked';
      if (day === cur) return 'today';
      return 'past';
    },

    /** Nombre de jours avant l'ouverture d'une case (>= 0) */
    daysUntil(day) {
      const target = new Date(year, 11, day, 0, 0, 0, 0);
      const now = Dates.now();
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      return Math.max(0, Math.round((target - startOfToday) / 86400000));
    },

    /** Message affiché quand on touche une case verrouillée */
    lockedMessage(day) {
      const n = Dates.daysUntil(day);
      const when = day === 1 ? 'le 1er décembre' : 'le ' + day + ' décembre';
      if (n <= 1) return 'Patience ! Cette case s\'ouvre demain, ' + when + '.';
      return 'Patience ! Cette case s\'ouvrira ' + when + ' (dans ' + n + ' jours).';
    },

    /** "lundi 30 novembre" */
    longDate(d) {
      const date = d || Dates.now();
      return DAYS_FR[date.getDay()] + ' ' + date.getDate() + ' ' + MONTHS_FR[date.getMonth()];
    },

    monthName(i) { return MONTHS_FR[i]; },

    /** Heure réelle décimale (ex. 17.5 = 17 h 30). Test : ?hour=18 */
    hourFloat() {
      try {
        const raw = new URLSearchParams(window.location.search).get('hour');
        if (raw !== null && raw !== '' && !isNaN(Number(raw))) return Util.clamp(Number(raw), 0, 23.99);
      } catch (e) { /* ignore */ }
      const real = new Date();
      return real.getHours() + real.getMinutes() / 60;
    },

    /** Jour du 31 décembre (date simulée prise en compte) */
    isNewYearsEve() {
      const n = Dates.now();
      return n.getMonth() === 11 && n.getDate() === 31;
    },

    /** Jours avant le 31 décembre (0 = aujourd'hui, négatif = déjà passé) */
    daysUntilNewYearsEve() {
      const target = new Date(year, 11, 31, 0, 0, 0, 0);
      const now = Dates.now();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      return Math.round((target - today) / 86400000);
    },

    /** Texte d'état de l'accueil */
    homeStatus() {
      const cur = Dates.currentDay();
      const opened = window.AventStorage.countOpened();
      if (cur === 0) {
        const n = Dates.daysUntil(1);
        return 'Rendez-vous dans <strong>' + Util.plural(n, 'jour', 'jours') + '</strong> pour la première case.';
      }
      if (cur === 25) {
        return 'Toutes les cases sont ouvrables. <strong>' + opened + '</strong> déjà découvertes.';
      }
      const waiting = Math.max(0, cur - opened);
      if (waiting === 0) return 'Tu es à jour ! Reviens demain pour la case suivante.';
      return '<strong>' + Util.plural(waiting, 'case t\'attend', 'cases t\'attendent') + '</strong> aujourd\'hui.';
    },

    /** Sous-titre de l'écran calendrier */
    calendarSub() {
      const cur = Dates.currentDay();
      const label = Dates.longDate();
      const cap = label.charAt(0).toUpperCase() + label.slice(1);
      if (Dates.isSimulated()) return cap + ' (date simulée)';
      return cap;
    }
  };

  window.AventDates = Dates;
})();
