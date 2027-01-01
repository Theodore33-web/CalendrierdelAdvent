/* ==========================================================
   DONNÉES — configuration, 24 surprises, cadeaux du sapin
   ========================================================== */
(function () {
  'use strict';

  /** Configuration générale */
  const CONFIG = {
    // Année du calendrier. En janvier, on affiche celui de l'année précédente
    // (toutes les cases restent ouvrables). Sinon : année en cours.
    year: (function () {
      const now = new Date();
      return now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
    })(),
    storagePrefix: 'avent',
    // Active la musique par défaut (le navigateur n'autorise le son qu'après un clic)
    musicDefault: true,
    // Volume général (0 à 1)
    volume: 0.5
  };

  /**
   * Les 24 cases. `icon` correspond à une clé de window.Icons.
   * Chaque texte fait entre 1 et 3 phrases.
   */
  const DAYS = [
    {
      day: 1, icon: 'etoile', title: 'L\'étoile du berger',
      text: 'Elle brille la première pour montrer le chemin. Ce soir, lève les yeux : la nuit d\'hiver est pleine de promesses.'
    },
    {
      day: 2, icon: 'bonnet', title: 'Le bonnet rouge',
      text: 'Le Père Noël a rangé le sien bien au chaud. Enfile ton plus beau bonnet : la fête commence pour de bon.'
    },
    {
      day: 3, icon: 'boule', title: 'La boule dorée',
      text: 'Dans son reflet, tout le salon scintille en miniature. Accroche-la là où la lumière la fera danser.'
    },
    {
      day: 4, icon: 'bonhomme', title: 'Le bonhomme de neige',
      text: 'Une carotte, deux boutons de charbon et un grand sourire. Il ne craint qu\'une chose : le soleil de midi.'
    },
    {
      day: 5, icon: 'sucre', title: 'Le sucre d\'orge',
      text: 'Rouge et blanc, comme une rayure de joie. Il paraît qu\'il a la forme d\'une canne de berger.'
    },
    {
      day: 6, icon: 'cloche', title: 'La cloche d\'argent',
      text: 'Dring ! Elle annonce la Saint-Nicolas aux quatre coins du village. Tends l\'oreille, elle chante pour toi.'
    },
    {
      day: 7, icon: 'painepice', title: 'Le pain d\'épices',
      text: 'Cannelle, gingembre et un soupçon de miel. Fais attention : il s\'enfuit toujours dès qu\'on ouvre le four.'
    },
    {
      day: 8, icon: 'flocon', title: 'Le flocon unique',
      text: 'Parmi des milliards, il n\'en existe pas deux identiques. Celui-ci est rien que pour toi.'
    },
    {
      day: 9, icon: 'chaussette', title: 'La chaussette de Noël',
      text: 'Accrochée au bord de la cheminée, elle attend patiemment. Elle a déjà prévu beaucoup de place.'
    },
    {
      day: 10, icon: 'couronne', title: 'La couronne de porte',
      text: 'Sapin, baies rouges et gros ruban : elle souhaite la bienvenue à chaque visiteur. Même aux lutins.'
    },
    {
      day: 11, icon: 'renne', title: 'Le renne curieux',
      text: 'Son nez est un peu rouge, mais ce n\'est que le froid. Il s\'entraîne déjà pour le grand voyage.'
    },
    {
      day: 12, icon: 'bougie', title: 'La bougie du soir',
      text: 'Une petite flamme suffit à réchauffer toute une pièce. Laisse-la veiller sur tes pensées douces.'
    },
    {
      day: 13, icon: 'chocolat', title: 'Le chocolat chaud',
      text: 'Avec une montagne de chantilly et deux guimauves. À siroter sous un plaid, évidemment.'
    },
    {
      day: 14, icon: 'cadeau', title: 'Le petit paquet',
      text: 'Pas besoin de savoir ce qu\'il y a dedans pour être heureux de le recevoir. Le ruban est déjà une promesse.'
    },
    {
      day: 15, icon: 'pomme', title: 'La pomme de pin',
      text: 'Ramassée dans la forêt, elle garde l\'odeur de la résine et du givre. Un peu de neige et la voilà parfaite.'
    },
    {
      day: 16, icon: 'luge', title: 'La luge',
      text: 'Une pente, de la poudreuse et des éclats de rire. Accroche-toi bien, ça descend vite !'
    },
    {
      day: 17, icon: 'moufles', title: 'Les moufles en laine',
      text: 'Tricotées maille après maille, elles gardent les doigts bien au chaud. Idéales pour les batailles de boules de neige.'
    },
    {
      day: 18, icon: 'houx', title: 'Le brin de houx',
      text: 'Feuilles piquantes, baies rouge vif : le houx a toujours décoré les fêtes d\'hiver. Il porte bonheur à la maison.'
    },
    {
      day: 19, icon: 'maisonpe', title: 'La maison en pain d\'épices',
      text: 'Toit de glaçage, fenêtres en sucre et bonbons plein le jardin. Personne ne résiste à en croquer un coin.'
    },
    {
      day: 20, icon: 'guirlande', title: 'La guirlande lumineuse',
      text: 'Une à une, les petites lumières s\'allument. Le soir tombe, et tout devient magique.'
    },
    {
      day: 21, icon: 'filante', title: 'L\'étoile filante',
      text: 'Aujourd\'hui, c\'est la nuit la plus longue de l\'année. Fais un vœu, elle t\'écoute sûrement.'
    },
    {
      day: 22, icon: 'lettre', title: 'La lettre au Père Noël',
      text: 'Elle a voyagé jusqu\'au pôle Nord, cachetée de cire rouge. Les lutins la lisent déjà avec le plus grand soin.'
    },
    {
      day: 23, icon: 'traineau', title: 'Le traîneau',
      text: 'Le voilà prêt, chargé jusqu\'au sommet. Demain, il traversera le ciel plus vite qu\'une étoile.'
    },
    {
      day: 24, icon: 'sapin', title: 'La nuit de Noël',
      text: 'Le sapin est illuminé et des cadeaux t\'attendent à ses pieds. Il ne reste plus qu\'à les ouvrir, un par un.'
    }
  ];

  /** Les cadeaux au pied du sapin (case 24) */
  const GIFTS = [
    {
      id: 'casse-noisette', icon: 'cassenoisette', title: 'Le casse-noisette',
      text: 'Un soldat de bois à la mine sévère, mais au cœur tendre. Il veille sur les friandises depuis toujours.',
      paper: ['#c9302a', '#f2b84b']
    },
    {
      id: 'ours', icon: 'ours', title: 'L\'ourson en peluche',
      text: 'Doux comme un nuage, avec un nœud autour du cou. Il adore les câlins et les histoires du soir.',
      paper: ['#1f7352', '#fde3a1']
    },
    {
      id: 'gui', icon: 'gui', title: 'Le gui porte-bonheur',
      text: 'Suspendu sous la porte, il autorise un baiser… et il porte chance toute l\'année.',
      paper: ['#17583f', '#f0705f']
    },
    {
      id: 'biscuit', icon: 'biscuit', title: 'Le biscuit étoilé',
      text: 'Sablé au beurre, saupoudré de sucre glace. Il a été croqué trois fois… dans l\'imagination des lutins.',
      paper: ['#f2b84b', '#b3261e']
    },
    {
      id: 'train', icon: 'train', title: 'Le petit train en bois',
      text: 'Tchou-tchou ! Il fait le tour du sapin à toute vapeur, avec un wagon rempli de rêves.',
      paper: ['#2c5aa0', '#fde3a1']
    },
    {
      id: 'pingouin', icon: 'pingouin', title: 'Le pingouin à écharpe',
      text: 'Venu de la banquise juste pour la fête, il trottine sur le parquet comme sur la glace.',
      paper: ['#e04a3f', '#f5f8ff']
    },
    {
      id: 'lanterne', icon: 'lanterne', title: 'La lanterne dorée',
      text: 'Sa lueur tremble doucement derrière le verre. Elle guide les voyageurs jusqu\'à la maison chaleureuse.',
      paper: ['#5a3a22', '#f8cd6e']
    },
    {
      id: 'ange', icon: 'ange', title: 'L\'ange gardien',
      text: 'Il pose ses ailes de lumière sur ta fenêtre. Il murmure que tout ira bien, cette nuit et toutes les autres.',
      paper: ['#f5f8ff', '#c9302a']
    }
  ];

  window.AventData = { CONFIG, DAYS, GIFTS };
})();

;
/* ==========================================================
   ICÔNES 1/4 — jours 1 à 8 (SVG dessinés à la main, animés en CSS)
   Chaque icône : viewBox 100×100, dégradés à ids uniques
   (Icons.render() ajoute un suffixe pour éviter les collisions).
   ========================================================== */
(function () {
  'use strict';

  const Icons = window.Icons = window.Icons || {};
  Icons.raw = Icons.raw || {};
  let uid = 0;

  /** Enveloppe SVG commune */
  Icons.wrap = function (inner) {
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">' + inner + '</svg>';
  };

  /** Retourne le SVG d'une icône avec des ids uniques */
  Icons.render = function (key) {
    const src = Icons.raw[key] || Icons.raw.etoile;
    const n = ++uid;
    return src
      .replace(/id="([\w-]+)"/g, 'id="$1-' + n + '"')
      .replace(/url\(#([\w-]+)\)/g, 'url(#$1-' + n + ')');
  };

  const W = Icons.wrap;

  /* 1 — Étoile ------------------------------------------------ */
  Icons.raw.etoile = W(`
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset=".55" stop-color="#f8cd6e"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
      <radialGradient id="h" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#fde3a1" stop-opacity=".7"/><stop offset="1" stop-color="#fde3a1" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle class="i-pulse" cx="50" cy="52" r="46" fill="url(#h)"/>
    <g class="i-float">
      <path d="M50 16 L58.8 39.9 L84.2 40.9 L64.3 56.6 L71.2 81.1 L50 67 L28.8 81.1 L35.7 56.6 L15.8 40.9 L41.2 39.9 Z"
            fill="url(#g)" stroke="#e0953a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 16 L50 67 L28.8 81.1 L35.7 56.6 L15.8 40.9 L41.2 39.9 Z" fill="#d98a2f" opacity=".28"/>
      <path d="M50 24 L55 40 L50 44 L45 40 Z" fill="#fff" opacity=".45"/>
    </g>
    <path class="i-twinkle" style="--d:.2s" d="M14 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#fff"/>
    <path class="i-twinkle" style="--d:1s" d="M84 18 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
    <path class="i-twinkle" style="--d:1.6s" d="M80 82 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fff"/>
  `);

  /* 2 — Bonnet de Père Noël ------------------------------------ */
  Icons.raw.bonnet = W(`
    <defs>
      <linearGradient id="r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f0705f"/><stop offset=".5" stop-color="#d63a30"/><stop offset="1" stop-color="#a51f19"/>
      </linearGradient>
      <linearGradient id="w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe8f7"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="90" rx="34" ry="4" fill="#000" opacity=".18"/>
    <g class="i-bob">
      <path d="M18 72 C20 44 36 22 60 17 C72 15 78 21 76 29 C72 43 78 58 84 72 Z" fill="url(#r)" stroke="#8f1a15" stroke-width="2" stroke-linejoin="round"/>
      <path d="M30 70 C32 50 40 34 54 24" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>
      <rect x="12" y="66" width="80" height="20" rx="10" fill="url(#w)" stroke="#c9d6ec" stroke-width="2"/>
      <circle cx="26" cy="76" r="1.8" fill="#c9d6ec"/><circle cx="46" cy="78" r="1.8" fill="#c9d6ec"/><circle cx="66" cy="76" r="1.8" fill="#c9d6ec"/><circle cx="80" cy="78" r="1.8" fill="#c9d6ec"/>
      <g class="i-swing" style="transform-origin:76px 20px">
        <circle cx="77" cy="20" r="10" fill="url(#w)" stroke="#c9d6ec" stroke-width="2"/>
        <circle cx="74" cy="17" r="3" fill="#fff"/>
      </g>
    </g>
  `);

  /* 3 — Boule de Noël ------------------------------------------ */
  Icons.raw.boule = W(`
    <defs>
      <radialGradient id="b" cx=".35" cy=".3" r=".85">
        <stop offset="0" stop-color="#ff9a86"/><stop offset=".45" stop-color="#d63a30"/><stop offset="1" stop-color="#8f1a15"/>
      </radialGradient>
      <linearGradient id="c" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
    </defs>
    <g class="i-swing" style="transform-origin:50px 6px">
      <path d="M50 6 L50 20" stroke="#e0953a" stroke-width="2"/>
      <circle cx="50" cy="20" r="3.4" fill="none" stroke="url(#c)" stroke-width="2.4"/>
      <rect x="41" y="23" width="18" height="11" rx="3" fill="url(#c)" stroke="#c07a28" stroke-width="1.5"/>
      <circle cx="50" cy="62" r="29" fill="url(#b)" stroke="#8f1a15" stroke-width="2"/>
      <path d="M22 66 Q50 82 78 66" fill="none" stroke="#f8cd6e" stroke-width="3.4" stroke-linecap="round"/>
      <g fill="#f8cd6e">
        <circle cx="32" cy="72" r="2.4"/><circle cx="42" cy="77" r="2.4"/><circle cx="50" cy="78.5" r="2.4"/><circle cx="58" cy="77" r="2.4"/><circle cx="68" cy="72" r="2.4"/>
      </g>
      <path d="M26 52 Q50 36 74 52" fill="none" stroke="#f8cd6e" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 7"/>
      <ellipse cx="38" cy="48" rx="7" ry="12" transform="rotate(25 38 48)" fill="#fff" opacity=".5"/>
      <circle cx="35" cy="40" r="2.6" fill="#fff" opacity=".9"/>
    </g>
  `);

  /* 4 — Bonhomme de neige -------------------------------------- */
  Icons.raw.bonhomme = W(`
    <defs>
      <radialGradient id="s" cx=".35" cy=".3" r=".9">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e7eefb"/><stop offset="1" stop-color="#bccbe6"/>
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="94" rx="30" ry="4" fill="#000" opacity=".15"/>
    <g class="i-bob">
      <path d="M36 52 L16 38" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>
      <path d="M22 42 L16 46 M22 42 L20 35" stroke="#6b4423" stroke-width="2" stroke-linecap="round"/>
      <path d="M64 52 L84 40" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>
      <path d="M78 43 L84 48 M78 43 L80 36" stroke="#6b4423" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="76" r="22" fill="url(#s)" stroke="#b3c3df" stroke-width="1.6"/>
      <circle cx="50" cy="51" r="17" fill="url(#s)" stroke="#b3c3df" stroke-width="1.6"/>
      <circle cx="50" cy="29" r="13" fill="url(#s)" stroke="#b3c3df" stroke-width="1.6"/>
      <rect x="38" y="6" width="24" height="12" rx="2" fill="#1b2638"/>
      <rect x="33" y="16" width="34" height="4" rx="2" fill="#0f1826"/>
      <rect x="38" y="13" width="24" height="3.4" fill="#c9302a"/>
      <g class="i-blink"><circle cx="45" cy="27" r="1.8" fill="#1b2638"/><circle cx="55" cy="27" r="1.8" fill="#1b2638"/></g>
      <path d="M50 30 L63 33 L50 34 Z" fill="#f2862e"/>
      <path d="M44 35 Q50 39 56 35" fill="none" stroke="#1b2638" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M35 41 Q50 49 65 41 L65 47 Q50 55 35 47 Z" fill="#c9302a"/>
      <path d="M58 46 L62 62 L69 60 L65 46 Z" fill="#a51f19"/>
      <g fill="#1b2638"><circle cx="50" cy="58" r="1.8"/><circle cx="50" cy="66" r="1.8"/><circle cx="50" cy="75" r="1.8"/></g>
    </g>
  `);

  /* 5 — Sucre d'orge ------------------------------------------- */
  Icons.raw.sucre = W(`
    <defs>
      <linearGradient id="w" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8eef9"/>
      </linearGradient>
    </defs>
    <g class="i-bob">
      <path d="M62 90 L62 40 C62 16 34 14 32 38" fill="none" stroke="#b3c3df" stroke-width="18" stroke-linecap="round"/>
      <path d="M62 90 L62 40 C62 16 34 14 32 38" fill="none" stroke="url(#w)" stroke-width="15" stroke-linecap="round"/>
      <path d="M62 88 L62 40 C62 16 34 14 32 38" fill="none" stroke="#d63a30" stroke-width="15" stroke-dasharray="7 11" stroke-dashoffset="-3"/>
      <path d="M56 86 L56 40 C56 22 40 20 38 36" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M62 66 C50 62 44 70 34 66 C44 58 52 60 62 66 Z" fill="#1f7352" transform="translate(6 -6)"/>
      <g transform="translate(62 62)">
        <path d="M0 0 C-14 -12 -22 -4 -22 4 C-22 12 -8 8 0 0 Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.4"/>
        <path d="M0 0 C14 -12 22 -4 22 4 C22 12 8 8 0 0 Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="4.4" fill="#f0705f" stroke="#8f1a15" stroke-width="1.2"/>
        <path d="M-2 4 L-8 16 L-2 13 Z M2 4 L8 16 L2 13 Z" fill="#b3261e"/>
      </g>
    </g>
  `);

  /* 6 — Cloche ------------------------------------------------- */
  Icons.raw.cloche = W(`
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e0953a"/><stop offset=".35" stop-color="#fff0b8"/><stop offset=".7" stop-color="#f8cd6e"/><stop offset="1" stop-color="#c07a28"/>
      </linearGradient>
    </defs>
    <g class="i-swing" style="transform-origin:50px 14px">
      <circle cx="50" cy="14" r="5" fill="none" stroke="#e0953a" stroke-width="3"/>
      <path d="M28 72 C28 52 30 30 50 24 C70 30 72 52 72 72 L82 80 L18 80 Z" fill="url(#g)" stroke="#c07a28" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M36 70 C36 54 38 40 48 32" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="18" y="78" width="64" height="5" rx="2.5" fill="#d98a2f"/>
      <g class="i-wave" style="transform-origin:50px 80px"><circle cx="50" cy="88" r="6.4" fill="#e0953a" stroke="#c07a28" stroke-width="1.6"/></g>
      <g transform="translate(50 26)">
        <path d="M0 0 C-12 -10 -20 -3 -19 4 C-18 11 -6 8 0 0 Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.3"/>
        <path d="M0 0 C12 -10 20 -3 19 4 C18 11 6 8 0 0 Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.3"/>
        <circle r="4" fill="#f0705f" stroke="#8f1a15" stroke-width="1.1"/>
      </g>
    </g>
    <path class="i-twinkle" style="--d:.4s" d="M14 40 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fff"/>
    <path class="i-twinkle" style="--d:1.2s" d="M86 34 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fde3a1"/>
  `);

  /* 7 — Bonhomme en pain d'épices ------------------------------ */
  Icons.raw.painepice = W(`
    <defs>
      <linearGradient id="d" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d89a58"/><stop offset="1" stop-color="#9a5f2c"/>
      </linearGradient>
    </defs>
    <g class="i-bob">
      <path d="M50 34 C40 34 34 36 28 40 L14 36 C8 35 5 42 9 47 L28 58 C28 64 24 72 20 82 C17 88 24 93 30 90 L50 78 L70 90 C76 93 83 88 80 82 C76 72 72 64 72 58 L91 47 C95 42 92 35 86 36 L72 40 C66 36 60 34 50 34 Z"
            fill="url(#d)" stroke="#7a4a20" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="50" cy="24" r="14" fill="url(#d)" stroke="#7a4a20" stroke-width="2"/>
      <path d="M13 40 Q17 44 22 42 M78 42 Q83 44 87 40" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 5"/>
      <path d="M26 84 Q30 82 34 84 M66 84 Q70 82 74 84" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 5"/>
      <g class="i-blink"><circle cx="44" cy="22" r="2.2" fill="#fff"/><circle cx="56" cy="22" r="2.2" fill="#fff"/></g>
      <path d="M43 29 Q50 35 57 29" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="40" cy="28" r="2.4" fill="#f0705f" opacity=".7"/><circle cx="60" cy="28" r="2.4" fill="#f0705f" opacity=".7"/>
      <circle cx="50" cy="48" r="3.6" fill="#d63a30" stroke="#8f1a15" stroke-width="1"/>
      <circle cx="50" cy="60" r="3.6" fill="#1f7352" stroke="#0f3d2c" stroke-width="1"/>
      <circle cx="50" cy="72" r="3.6" fill="#d63a30" stroke="#8f1a15" stroke-width="1"/>
      <path d="M40 36 Q50 42 60 36" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  `);

  /* 8 — Flocon -------------------------------------------------- */
  (function () {
    function arm(angle) {
      return '<g transform="rotate(' + angle + ' 50 50)">' +
        '<line x1="50" y1="50" x2="50" y2="10"/>' +
        '<line x1="50" y1="30" x2="40" y2="20"/><line x1="50" y1="30" x2="60" y2="20"/>' +
        '<line x1="50" y1="41" x2="43" y2="34"/><line x1="50" y1="41" x2="57" y2="34"/>' +
        '<circle cx="50" cy="10" r="2.4" fill="#e8f3ff" stroke="none"/>' +
        '</g>';
    }
    let arms = '';
    for (let k = 0; k < 6; k++) arms += arm(k * 60);
    Icons.raw.flocon = W(`
      <defs>
        <radialGradient id="h" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#bcdcff" stop-opacity=".55"/><stop offset="1" stop-color="#bcdcff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="f" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#a9cdf5"/>
        </linearGradient>
      </defs>
      <circle class="i-pulse" cx="50" cy="50" r="46" fill="url(#h)"/>
      <g class="i-spin">
        <g stroke="url(#f)" stroke-width="3.6" stroke-linecap="round" fill="none">${arms}</g>
        <polygon points="50,40 58.7,45 58.7,55 50,60 41.3,55 41.3,45" fill="#e8f3ff" stroke="#a9cdf5" stroke-width="1.6"/>
      </g>
      <circle class="i-twinkle" style="--d:.3s" cx="14" cy="20" r="2" fill="#fff"/>
      <circle class="i-twinkle" style="--d:1.1s" cx="88" cy="78" r="2.4" fill="#fff"/>
      <circle class="i-twinkle" style="--d:1.7s" cx="84" cy="16" r="1.6" fill="#cfe6ff"/>
    `);
  })();
})();

;
/* ==========================================================
   ICÔNES 2/4 — jours 9 à 16
   ========================================================== */
(function () {
  'use strict';

  const Icons = window.Icons;
  const W = Icons.wrap;

  /* 9 — Chaussette de Noël ------------------------------------- */
  Icons.raw.chaussette = W(`
    <defs>
      <linearGradient id="r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f0705f"/><stop offset="1" stop-color="#a51f19"/>
      </linearGradient>
      <linearGradient id="w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe8f7"/>
      </linearGradient>
    </defs>
    <path d="M50 4 L50 14" stroke="#e0953a" stroke-width="2.4"/>
    <g class="i-swing" style="transform-origin:50px 14px">
      <path d="M32 24 L66 24 L66 58 C66 66 74 68 82 74 C90 80 88 90 78 90 L52 90 C38 90 32 80 32 66 Z"
            fill="url(#r)" stroke="#8f1a15" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="28" y="14" width="42" height="14" rx="7" fill="url(#w)" stroke="#c9d6ec" stroke-width="2"/>
      <path d="M32 78 C40 86 56 86 66 80" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
      <path d="M36 40 L52 40 M36 50 L52 50" stroke="#1f7352" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="44" cy="58" r="4" fill="#f8cd6e"/>
      <path d="M44 54 L44 62 M40 58 L48 58" stroke="#e0953a" stroke-width="1.4"/>
      <path d="M40 30 C38 50 40 60 42 70" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>
    </g>
    <path class="i-twinkle" style="--d:.5s" d="M82 30 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
  `);

  /* 10 — Couronne de porte ------------------------------------- */
  (function () {
    let leaves = '';
    for (let i = 0; i < 18; i++) {
      const a = i * 20;
      const tone = i % 2 ? '#1f7352' : '#17583f';
      leaves += '<g transform="rotate(' + a + ' 50 50) translate(50 12)">' +
        '<path d="M0 0 C-7 6 -8 16 0 24 C8 16 7 6 0 0Z" fill="' + tone + '" stroke="#0f3d2c" stroke-width="1.2"/>' +
        '<path d="M0 3 L0 20" stroke="#0f3d2c" stroke-width="1" opacity=".6"/></g>';
    }
    let berries = '';
    [[50, 14], [82, 40], [74, 78], [32, 82], [18, 44]].forEach(function (p, k) {
      berries += '<g class="i-pulse" style="--d:' + (k * .3) + 's"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" fill="#d63a30" stroke="#8f1a15" stroke-width="1"/>' +
        '<circle cx="' + (p[0] - 1) + '" cy="' + (p[1] - 1) + '" r="1" fill="#fff" opacity=".8"/></g>';
    });
    Icons.raw.couronne = W(`
      <g class="i-bob">
        <circle cx="50" cy="52" r="34" fill="none" stroke="#0f3d2c" stroke-width="12" opacity=".35"/>
        <g transform="translate(0 4)">${leaves}${berries}</g>
        <g transform="translate(50 92)">
          <path d="M0 0 C-14 -10 -24 -2 -22 6 C-20 14 -6 10 0 0Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.4"/>
          <path d="M0 0 C14 -10 24 -2 22 6 C20 14 6 10 0 0Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.4"/>
          <circle r="4.6" fill="#f0705f" stroke="#8f1a15" stroke-width="1.2"/>
        </g>
      </g>
    `);
  })();

  /* 11 — Renne -------------------------------------------------- */
  Icons.raw.renne = W(`
    <defs>
      <linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b8814f"/><stop offset="1" stop-color="#7a4a20"/>
      </linearGradient>
    </defs>
    <g class="i-bob">
      <g stroke="#7a4a20" stroke-width="4" stroke-linecap="round" fill="none">
        <path d="M34 34 C28 22 22 18 16 10 M26 22 C20 22 14 20 12 16 M30 28 C24 30 20 28 16 26"/>
        <path d="M66 34 C72 22 78 18 84 10 M74 22 C80 22 86 20 88 16 M70 28 C76 30 80 28 84 26"/>
      </g>
      <ellipse cx="30" cy="44" rx="8" ry="5" transform="rotate(-30 30 44)" fill="url(#b)" stroke="#6a3f1a" stroke-width="1.6"/>
      <ellipse cx="70" cy="44" rx="8" ry="5" transform="rotate(30 70 44)" fill="url(#b)" stroke="#6a3f1a" stroke-width="1.6"/>
      <path d="M34 36 C34 30 42 28 50 28 C58 28 66 30 66 36 C66 52 62 64 56 74 C54 80 46 80 44 74 C38 64 34 52 34 36Z"
            fill="url(#b)" stroke="#6a3f1a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M40 60 C44 70 56 70 60 60 C62 72 56 82 50 82 C44 82 38 72 40 60Z" fill="#e7c9a3"/>
      <g class="i-blink">
        <circle cx="43" cy="46" r="3.6" fill="#fff"/><circle cx="57" cy="46" r="3.6" fill="#fff"/>
        <circle cx="43.6" cy="46.4" r="2" fill="#2a1a0c"/><circle cx="57.6" cy="46.4" r="2" fill="#2a1a0c"/>
      </g>
      <g class="i-pulse">
        <circle cx="50" cy="72" r="6.4" fill="#d63a30" stroke="#8f1a15" stroke-width="1.6"/>
        <circle cx="48" cy="70" r="1.8" fill="#fff" opacity=".85"/>
      </g>
      <path d="M44 64 C46 66 54 66 56 64" fill="none" stroke="#6a3f1a" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M36 80 Q50 92 64 80 L64 86 Q50 98 36 86Z" fill="#1f7352"/>
      <circle cx="50" cy="90" r="3" fill="#f8cd6e"/>
    </g>
  `);

  /* 12 — Bougie ------------------------------------------------- */
  Icons.raw.bougie = W(`
    <defs>
      <linearGradient id="c" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e7dac0"/><stop offset=".4" stop-color="#fff6e4"/><stop offset="1" stop-color="#d4c2a0"/>
      </linearGradient>
      <radialGradient id="f" cx=".5" cy=".7" r=".6">
        <stop offset="0" stop-color="#fff6c8"/><stop offset=".4" stop-color="#ffc83e"/><stop offset="1" stop-color="#f2862e"/>
      </radialGradient>
      <radialGradient id="h" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffd35f" stop-opacity=".6"/><stop offset="1" stop-color="#ffd35f" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle class="i-pulse" cx="50" cy="32" r="34" fill="url(#h)"/>
    <ellipse cx="50" cy="92" rx="30" ry="4" fill="#000" opacity=".18"/>
    <path d="M18 78 C22 66 40 60 50 66 C60 60 78 66 82 78 C74 90 26 90 18 78Z" fill="#17583f" stroke="#0f3d2c" stroke-width="1.6"/>
    <g fill="#d63a30"><circle cx="30" cy="76" r="3"/><circle cx="68" cy="78" r="3"/><circle cx="50" cy="74" r="3"/></g>
    <rect x="36" y="42" width="28" height="42" rx="4" fill="url(#c)" stroke="#c9b48c" stroke-width="1.6"/>
    <path d="M36 46 C42 56 46 46 52 54 C58 62 62 48 64 52 L64 42 L36 42Z" fill="#d63a30" opacity=".85"/>
    <path d="M50 42 L50 34" stroke="#3a2a1a" stroke-width="2.4" stroke-linecap="round"/>
    <g class="i-flicker">
      <path d="M50 10 C58 20 60 28 50 36 C40 28 42 20 50 10Z" fill="url(#f)"/>
      <path d="M50 22 C54 27 54 32 50 35 C46 32 46 27 50 22Z" fill="#fff6c8" opacity=".9"/>
    </g>
  `);

  /* 13 — Chocolat chaud ---------------------------------------- */
  Icons.raw.chocolat = W(`
    <defs>
      <linearGradient id="m" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e04a3f"/><stop offset="1" stop-color="#9a1f18"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="90" rx="36" ry="4.4" fill="#000" opacity=".18"/>
    <g fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7">
      <path class="i-steam" style="--d:0s" d="M38 24 C34 18 42 14 38 8"/>
      <path class="i-steam" style="--d:.9s" d="M50 22 C46 16 54 12 50 6"/>
      <path class="i-steam" style="--d:1.8s" d="M62 24 C58 18 66 14 62 8"/>
    </g>
    <path d="M72 46 C90 44 92 66 72 70" fill="none" stroke="#9a1f18" stroke-width="7" stroke-linecap="round"/>
    <path d="M22 40 L78 40 L72 78 C71 85 66 88 60 88 L40 88 C34 88 29 85 28 78Z" fill="url(#m)" stroke="#7a1812" stroke-width="2.4" stroke-linejoin="round"/>
    <ellipse cx="50" cy="40" rx="28" ry="6" fill="#3a2214" stroke="#2a180d" stroke-width="1.6"/>
    <path d="M24 38 C26 26 38 22 50 26 C62 22 74 26 76 38 C66 42 34 42 24 38Z" fill="#fff" stroke="#dfe8f7" stroke-width="1.6"/>
    <circle cx="36" cy="30" r="5" fill="#fff"/><circle cx="62" cy="30" r="5" fill="#fff"/>
    <circle cx="44" cy="27" r="5" fill="#ffd9e3" stroke="#f3bccb" stroke-width="1"/>
    <circle cx="56" cy="29" r="4.4" fill="#fff" stroke="#dfe8f7" stroke-width="1"/>
    <path d="M30 56 L34 56 M42 60 L46 60 M54 56 L58 56 M64 62 L68 62" stroke="#f8cd6e" stroke-width="3" stroke-linecap="round"/>
    <path d="M32 64 L42 64 M58 70 L68 70" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>
  `);

  /* 14 — Petit paquet ------------------------------------------ */
  Icons.raw.cadeau = W(`
    <defs>
      <linearGradient id="p" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2c5aa0"/><stop offset="1" stop-color="#16315e"/>
      </linearGradient>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="92" rx="34" ry="4" fill="#000" opacity=".18"/>
    <g class="i-bob">
      <rect x="16" y="44" width="68" height="46" rx="4" fill="url(#p)" stroke="#102447" stroke-width="2.4"/>
      <rect x="12" y="34" width="76" height="16" rx="4" fill="#3a6cb8" stroke="#102447" stroke-width="2.4"/>
      <rect x="44" y="34" width="12" height="56" fill="url(#g)"/>
      <rect x="44" y="34" width="12" height="16" fill="#e0953a" opacity=".5"/>
      <g fill="#fff" opacity=".55">
        <circle cx="26" cy="60" r="2"/><circle cx="34" cy="74" r="2"/><circle cx="72" cy="58" r="2"/><circle cx="66" cy="78" r="2"/>
      </g>
      <path d="M50 34 C36 20 22 22 26 30 C30 36 44 36 50 34Z" fill="url(#g)" stroke="#c07a28" stroke-width="1.8"/>
      <path d="M50 34 C64 20 78 22 74 30 C70 36 56 36 50 34Z" fill="url(#g)" stroke="#c07a28" stroke-width="1.8"/>
      <circle cx="50" cy="34" r="5.4" fill="#f8cd6e" stroke="#c07a28" stroke-width="1.8"/>
    </g>
    <path class="i-twinkle" style="--d:.2s" d="M14 22 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fff"/>
    <path class="i-twinkle" style="--d:1.2s" d="M86 18 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fde3a1"/>
  `);

  /* 15 — Pomme de pin ------------------------------------------ */
  (function () {
    let scales = '';
    const rows = [[50, 24, 3], [50, 36, 4], [50, 48, 5], [50, 60, 4], [50, 72, 3]];
    rows.forEach(function (r, ri) {
      const n = r[2];
      const w = 14;
      for (let k = 0; k < n; k++) {
        const x = r[0] - ((n - 1) * w) / 2 + k * w;
        const tone = (ri + k) % 2 ? '#a06a38' : '#8a5628';
        scales += '<path d="M' + (x - 8) + ' ' + (r[1] - 6) + ' Q' + x + ' ' + (r[1] - 10) + ' ' + (x + 8) + ' ' + (r[1] - 6) +
          ' L' + (x + 7) + ' ' + (r[1] + 8) + ' Q' + x + ' ' + (r[1] + 14) + ' ' + (x - 7) + ' ' + (r[1] + 8) + 'Z" fill="' + tone + '" stroke="#5a3a1c" stroke-width="1.4"/>' +
          '<path d="M' + (x - 5) + ' ' + (r[1] - 4) + ' Q' + x + ' ' + (r[1] - 7) + ' ' + (x + 5) + ' ' + (r[1] - 4) + '" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>';
      }
    });
    Icons.raw.pomme = W(`
      <g class="i-swing" style="transform-origin:50px 8px">
        <path d="M50 8 L50 20" stroke="#5a3a1c" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 10 C36 4 24 8 20 16 C32 18 44 16 50 10Z" fill="#1f7352" stroke="#0f3d2c" stroke-width="1.4"/>
        <path d="M50 10 C64 4 76 8 80 16 C68 18 56 16 50 10Z" fill="#17583f" stroke="#0f3d2c" stroke-width="1.4"/>
        <path d="M50 18 C30 20 22 44 28 66 C32 82 42 92 50 94 C58 92 68 82 72 66 C78 44 70 20 50 18Z" fill="#7a4a20" stroke="#5a3a1c" stroke-width="2"/>
        ${scales}
        <path d="M30 44 C28 58 32 72 40 84" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>
        <path d="M32 24 C40 18 60 18 68 24 C62 28 38 28 32 24Z" fill="#fff" opacity=".92"/>
        <circle cx="42" cy="22" r="3" fill="#fff"/><circle cx="58" cy="22" r="3" fill="#fff"/>
      </g>
      <circle class="i-twinkle" style="--d:.2s" cx="14" cy="34" r="2" fill="#fff"/>
      <circle class="i-twinkle" style="--d:1.2s" cx="88" cy="58" r="2.2" fill="#fff"/>
    `);
  })();

  /* 16 — Luge --------------------------------------------------- */
  Icons.raw.luge = W(`
    <defs>
      <linearGradient id="w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b8814f"/><stop offset="1" stop-color="#7a4a20"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="90" rx="40" ry="4" fill="#000" opacity=".15"/>
    <g class="i-bob">
      <path d="M8 74 C8 64 20 62 24 70 L82 70 C92 70 94 60 88 56" fill="none" stroke="#9aa6bd" stroke-width="5" stroke-linecap="round"/>
      <path d="M14 82 C10 82 8 78 10 76 L84 76 C92 76 96 68 90 62" fill="none" stroke="#c4ced9" stroke-width="3" stroke-linecap="round"/>
      <rect x="20" y="52" width="4.4" height="24" fill="#6a3f1a"/>
      <rect x="46" y="52" width="4.4" height="24" fill="#6a3f1a"/>
      <rect x="72" y="52" width="4.4" height="24" fill="#6a3f1a"/>
      <rect x="14" y="44" width="72" height="12" rx="3" fill="url(#w)" stroke="#5a3a1c" stroke-width="2"/>
      <path d="M20 48 L80 48 M20 52 L80 52" stroke="#5a3a1c" stroke-width="1" opacity=".6"/>
      <path d="M86 50 Q94 44 90 34" fill="none" stroke="#d63a30" stroke-width="3" stroke-linecap="round"/>
      <g class="i-wave" style="transform-origin:44px 42px">
        <circle cx="42" cy="22" r="7" fill="#f0c9a0" stroke="#a8764a" stroke-width="1.4"/>
        <path d="M34 20 C34 10 52 10 50 20 Z" fill="#d63a30"/>
        <circle cx="42" cy="10" r="3.4" fill="#fff"/>
        <path d="M34 32 L52 32 L56 44 L30 44Z" fill="#1f7352" stroke="#0f3d2c" stroke-width="1.4"/>
        <path d="M34 28 L52 28 L52 33 L34 33Z" fill="#c9302a"/>
        <path d="M50 38 L62 30" stroke="#1f7352" stroke-width="5" stroke-linecap="round"/>
        <circle cx="64" cy="29" r="3.6" fill="#d63a30"/>
      </g>
    </g>
    <path class="i-twinkle" style="--d:.4s" d="M14 28 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fff"/>
  `);
})();

;
/* ==========================================================
   ICÔNES 3/4 — jours 17 à 24
   ========================================================== */
(function () {
  'use strict';

  const Icons = window.Icons;
  const W = Icons.wrap;

  /* 17 — Moufles ------------------------------------------------ */
  Icons.raw.moufles = W(`
    <defs>
      <linearGradient id="r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f0705f"/><stop offset="1" stop-color="#a51f19"/>
      </linearGradient>
    </defs>
    <path d="M30 6 C30 20 44 24 50 34 M70 6 C70 20 56 24 50 34" fill="none" stroke="#e7dac0" stroke-width="2.4" stroke-dasharray="3 3"/>
    <g class="i-wave" style="transform-origin:28px 90px">
      <path d="M14 52 C12 36 16 24 26 24 C34 24 36 34 34 44 C40 40 48 44 46 52 L46 70 C46 80 42 88 30 88 C20 88 14 80 14 70Z"
            fill="url(#r)" stroke="#8f1a15" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="12" y="76" width="36" height="14" rx="4" fill="#fff" stroke="#c9d6ec" stroke-width="2"/>
      <path d="M16 60 L44 60 M16 66 L44 66" stroke="#fff" stroke-width="2.4" opacity=".7" stroke-dasharray="4 3"/>
      <path d="M26 34 l3 5 3 -5 M22 46 l4 4 4 -4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="i-wave" style="transform-origin:72px 90px;animation-delay:.5s">
      <path d="M86 52 C88 36 84 24 74 24 C66 24 64 34 66 44 C60 40 52 44 54 52 L54 70 C54 80 58 88 70 88 C80 88 86 80 86 70Z"
            fill="url(#r)" stroke="#8f1a15" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="52" y="76" width="36" height="14" rx="4" fill="#fff" stroke="#c9d6ec" stroke-width="2"/>
      <path d="M56 60 L84 60 M56 66 L84 66" stroke="#fff" stroke-width="2.4" opacity=".7" stroke-dasharray="4 3"/>
      <path d="M74 34 l3 5 3 -5 M70 46 l4 4 4 -4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    </g>
  `);

  /* 18 — Houx --------------------------------------------------- */
  (function () {
    function leaf(rot, tone) {
      return '<g transform="translate(50 56) rotate(' + rot + ')">' +
        '<path d="M0 0 C-4 -6 -12 -8 -10 -16 C-14 -18 -14 -26 -8 -26 C-8 -32 -2 -34 0 -40 C2 -34 8 -32 8 -26 C14 -26 14 -18 10 -16 C12 -8 4 -6 0 0Z" fill="' + tone + '" stroke="#0f3d2c" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M0 0 L0 -34" stroke="#0f3d2c" stroke-width="1.2" opacity=".6"/></g>';
    }
    Icons.raw.houx = W(`
      <g class="i-bob">
        ${leaf(-60, '#17583f')}${leaf(60, '#17583f')}${leaf(-18, '#1f7352')}${leaf(18, '#1f7352')}${leaf(180, '#17583f')}
        <g class="i-pulse"><circle cx="42" cy="58" r="8" fill="#d63a30" stroke="#8f1a15" stroke-width="1.6"/><circle cx="39" cy="55" r="2.4" fill="#fff" opacity=".85"/></g>
        <g class="i-pulse" style="--d:.4s"><circle cx="58" cy="58" r="8" fill="#d63a30" stroke="#8f1a15" stroke-width="1.6"/><circle cx="55" cy="55" r="2.4" fill="#fff" opacity=".85"/></g>
        <g class="i-pulse" style="--d:.8s"><circle cx="50" cy="68" r="8" fill="#d63a30" stroke="#8f1a15" stroke-width="1.6"/><circle cx="47" cy="65" r="2.4" fill="#fff" opacity=".85"/></g>
      </g>
      <path class="i-twinkle" style="--d:.6s" d="M86 22 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fff"/>
    `);
  })();

  /* 19 — Maison en pain d'épices -------------------------------- */
  Icons.raw.maisonpe = W(`
    <defs>
      <linearGradient id="d" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d89a58"/><stop offset="1" stop-color="#9a5f2c"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="92" rx="40" ry="5" fill="#fff" opacity=".85"/>
    <g class="i-bob">
      <rect x="20" y="46" width="60" height="42" rx="3" fill="url(#d)" stroke="#7a4a20" stroke-width="2.4"/>
      <path d="M12 50 L50 16 L88 50Z" fill="#c9302a" stroke="#8f1a15" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M12 50 C20 56 26 44 34 52 C42 60 48 46 56 54 C64 62 70 46 78 54 C82 58 86 54 88 50 L82 44 L18 44Z" fill="#fff" stroke="#dfe8f7" stroke-width="1.4"/>
      <circle cx="40" cy="36" r="3.4" fill="#f8cd6e"/><circle cx="50" cy="30" r="3.4" fill="#1f7352"/><circle cx="60" cy="38" r="3.4" fill="#f8cd6e"/>
      <rect x="62" y="20" width="10" height="16" fill="#8a2f26"/><rect x="60" y="17" width="14" height="5" rx="2" fill="#fff"/>
      <rect x="42" y="62" width="16" height="26" rx="8" fill="#5a3a1c" stroke="#3f2810" stroke-width="1.6"/>
      <circle cx="54" cy="76" r="1.6" fill="#f8cd6e"/>
      <rect class="i-pulse" x="25" y="58" width="13" height="13" rx="2" fill="#ffd35f" stroke="#fff" stroke-width="2"/>
      <rect class="i-pulse" style="--d:.7s" x="62" y="58" width="13" height="13" rx="2" fill="#ffd35f" stroke="#fff" stroke-width="2"/>
      <path d="M31.5 58 L31.5 71 M25 64.5 L38 64.5 M68.5 58 L68.5 71 M62 64.5 L75 64.5" stroke="#fff" stroke-width="1.4"/>
      <g fill="#fff"><path d="M20 80 q4 -6 8 0z"/><path d="M72 80 q4 -6 8 0z"/></g>
      <circle cx="26" cy="84" r="3" fill="#d63a30"/><circle cx="74" cy="84" r="3" fill="#1f7352"/>
      <path d="M20 90 L12 90 M80 90 L88 90" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 5"/>
    </g>
  `);

  /* 20 — Guirlande lumineuse ------------------------------------ */
  (function () {
    const colors = ['#e04a3f', '#f8cd6e', '#4ad6b0', '#6aa8ff', '#f0705f', '#fde3a1'];
    let bulbs = '';
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const x = 18 + t * 64;
      const y = 28 + Math.sin(t * Math.PI) * 30 + (i % 2 ? 4 : 0);
      const c = colors[i % colors.length];
      bulbs += '<g class="i-pulse" style="--d:' + (i * .35).toFixed(2) + 's">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 12).toFixed(1) + '" r="10" fill="' + c + '" opacity=".25"/>' +
        '<rect x="' + (x - 2.4).toFixed(1) + '" y="' + (y - 2).toFixed(1) + '" width="4.8" height="6" rx="1" fill="#2c3a52"/>' +
        '<path d="M' + (x - 6) + ' ' + (y + 5) + ' C' + (x - 6) + ' ' + (y + 20) + ' ' + (x + 6) + ' ' + (y + 20) + ' ' + (x + 6) + ' ' + (y + 5) + 'Z" fill="' + c + '" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/>' +
        '<ellipse cx="' + (x - 2).toFixed(1) + '" cy="' + (y + 9).toFixed(1) + '" rx="1.6" ry="3" fill="#fff" opacity=".7"/></g>';
    }
    Icons.raw.guirlande = W(`
      <path d="M6 24 C30 70 70 70 94 24" fill="none" stroke="#17583f" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M6 24 C30 70 70 70 94 24" fill="none" stroke="#1f7352" stroke-width="1.4" stroke-dasharray="2 4"/>
      ${bulbs}
      <circle cx="6" cy="24" r="4" fill="#e0953a"/><circle cx="94" cy="24" r="4" fill="#e0953a"/>
    `);
  })();

  /* 21 — Étoile filante ----------------------------------------- */
  Icons.raw.filante = W(`
    <defs>
      <linearGradient id="t" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fde3a1"/>
      </linearGradient>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
    </defs>
    <g class="i-float">
      <path d="M92 6 L50 46 L56 52Z" fill="url(#t)"/>
      <path d="M96 22 L58 52 L62 58Z" fill="url(#t)" opacity=".6"/>
      <path d="M78 4 L48 40 L54 44Z" fill="url(#t)" opacity=".5"/>
      <path d="M38 40 L45 56 L62 58 L49 69 L53 86 L38 77 L23 86 L27 69 L14 58 L31 56Z" fill="url(#g)" stroke="#e0953a" stroke-width="2.4" stroke-linejoin="round" transform="translate(14 2)"/>
    </g>
    <path class="i-twinkle" style="--d:.2s" d="M14 20 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fff"/>
    <path class="i-twinkle" style="--d:1s" d="M24 82 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fde3a1"/>
    <circle class="i-twinkle" style="--d:1.5s" cx="84" cy="64" r="2.2" fill="#fff"/>
  `);

  /* 22 — Lettre au Père Noël ------------------------------------ */
  Icons.raw.lettre = W(`
    <defs>
      <linearGradient id="p" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff6e4"/><stop offset="1" stop-color="#e8d6b0"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="90" rx="38" ry="4" fill="#000" opacity=".16"/>
    <g class="i-bob">
      <rect x="10" y="26" width="80" height="58" rx="4" fill="url(#p)" stroke="#bda57a" stroke-width="2.4"/>
      <path d="M10 30 L50 62 L90 30" fill="none" stroke="#bda57a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M10 82 L38 54 M90 82 L62 54" stroke="#bda57a" stroke-width="2" fill="none"/>
      <g stroke="#c9302a" stroke-width="3" opacity=".9"><path d="M10 30 L10 84 M90 30 L90 84 M10 84 L90 84" stroke-dasharray="8 6"/></g>
      <path d="M10 26 L50 60 L90 26Z" fill="#f4e8cb" stroke="#bda57a" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="50" cy="58" r="10" fill="#c9302a" stroke="#8f1a15" stroke-width="1.8"/>
      <path d="M50 52 l2.4 4.8 5.2.8 -3.8 3.6 .9 5.2 -4.7 -2.5 -4.7 2.5 .9 -5.2 -3.8 -3.6 5.2 -.8z" fill="#fde3a1" transform="translate(0 -2) scale(1)" opacity=".9"/>
      <g transform="translate(70 6)">
        <rect width="22" height="26" rx="2" fill="#fff" stroke="#c9302a" stroke-width="1.6" transform="rotate(8 11 13)"/>
        <path d="M11 6 L13 11 L18 11 L14 14 L15.6 19 L11 16 L6.4 19 L8 14 L4 11 L9 11Z" fill="#f8cd6e" transform="rotate(8 11 13)"/>
      </g>
    </g>
    <path class="i-twinkle" style="--d:.3s" d="M10 12 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
  `);

  /* 23 — Traîneau ----------------------------------------------- */
  Icons.raw.traineau = W(`
    <defs>
      <linearGradient id="r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e04a3f"/><stop offset="1" stop-color="#8f1a15"/>
      </linearGradient>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
    </defs>
    <g class="i-bob">
      <path d="M6 70 C2 70 2 62 6 60 L90 60 C96 60 98 52 94 48" fill="none" stroke="url(#g)" stroke-width="5" stroke-linecap="round"/>
      <path d="M20 60 L20 72 M56 60 L56 72 M80 60 L80 72" stroke="#c07a28" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M14 72 C10 72 10 66 14 66 L90 66" fill="none" stroke="#e0953a" stroke-width="3" stroke-linecap="round"/>
      <path d="M12 30 C10 46 18 60 30 60 L84 60 C90 60 92 54 90 46 L88 30 C70 40 40 42 12 30Z" fill="url(#r)" stroke="#6e1410" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M12 30 C40 42 70 40 88 30" fill="none" stroke="#f8cd6e" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M22 46 C34 52 66 52 80 46" fill="none" stroke="#f8cd6e" stroke-width="2.4" stroke-dasharray="1 6" stroke-linecap="round"/>
      <g>
        <rect x="26" y="14" width="22" height="22" rx="3" fill="#2c5aa0" stroke="#102447" stroke-width="2"/>
        <rect x="35" y="14" width="4" height="22" fill="#f8cd6e"/><rect x="26" y="23" width="22" height="4" fill="#f8cd6e"/>
        <rect x="52" y="20" width="18" height="16" rx="3" fill="#1f7352" stroke="#0f3d2c" stroke-width="2"/>
        <rect x="59" y="20" width="4" height="16" fill="#f0705f"/>
        <rect x="68" y="10" width="14" height="26" rx="6" fill="#fff" stroke="#c9d6ec" stroke-width="2"/>
        <circle cx="75" cy="14" r="2" fill="#c9302a"/><circle cx="75" cy="22" r="2" fill="#c9302a"/>
      </g>
    </g>
    <path class="i-twinkle" style="--d:.2s" d="M10 16 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
    <path class="i-twinkle" style="--d:1.1s" d="M92 70 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fff"/>
  `);

  /* 24 — Sapin illuminé (icône + grande version pour la scène) --- */
  (function () {
    function lights(list) {
      return list.map(function (p, i) {
        const colors = ['#f8cd6e', '#e04a3f', '#6aa8ff', '#4ad6b0'];
        return '<circle class="t-light i-twinkle" style="--d:' + (i * .22).toFixed(2) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="2.8" fill="' + colors[i % 4] + '"/>';
      }).join('');
    }
    const pts = [[44, 34], [58, 40], [38, 52], [52, 56], [64, 60], [34, 70], [48, 72], [62, 76], [74, 78], [28, 84], [44, 86], [58, 88]];
    Icons.raw.sapin = W(`
      <defs>
        <linearGradient id="t" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2d9468"/><stop offset="1" stop-color="#0f3d2c"/>
        </linearGradient>
        <radialGradient id="h" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fde3a1" stop-opacity=".5"/><stop offset="1" stop-color="#fde3a1" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle class="i-pulse" cx="50" cy="50" r="48" fill="url(#h)"/>
      <rect x="44" y="84" width="12" height="10" rx="2" fill="#6a3f1a"/>
      <path d="M50 14 L68 42 L60 42 L78 66 L68 66 L88 88 L12 88 L32 66 L22 66 L40 42 L32 42Z" fill="url(#t)" stroke="#0a2a1e" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M50 14 L40 42 L22 66 L12 88 L50 88Z" fill="#000" opacity=".12"/>
      ${lights(pts)}
      <path d="M32 58 C44 66 58 62 70 54" fill="none" stroke="#f8cd6e" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 5"/>
      <path class="i-float" d="M50 2 L53.4 10 L62 11 L55.6 16.8 L57.4 25 L50 20.6 L42.6 25 L44.4 16.8 L38 11 L46.6 10Z" fill="#fde3a1" stroke="#e0953a" stroke-width="1.6" stroke-linejoin="round"/>
      <g><rect x="22" y="86" width="16" height="10" rx="2" fill="#c9302a"/><rect x="29" y="86" width="2.4" height="10" fill="#f8cd6e"/>
         <rect x="62" y="84" width="18" height="12" rx="2" fill="#2c5aa0"/><rect x="70" y="84" width="2.4" height="12" fill="#f8cd6e"/></g>
    `);
  })();
})();

;
/* ==========================================================
   ICÔNES 4/4 — cadeaux du sapin + feu d'artifice (bouton d'accueil)
   ========================================================== */
(function () {
  'use strict';

  const Icons = window.Icons;
  const W = Icons.wrap;

  /* Casse-noisette */
  Icons.raw.cassenoisette = W(`
    <defs>
      <linearGradient id="r" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#a51f19"/><stop offset=".5" stop-color="#e04a3f"/><stop offset="1" stop-color="#a51f19"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="94" rx="24" ry="3.6" fill="#000" opacity=".18"/>
    <g class="i-bob">
      <rect x="32" y="84" width="36" height="8" rx="2" fill="#5a3a1c"/>
      <rect x="34" y="52" width="32" height="34" rx="3" fill="url(#r)" stroke="#6e1410" stroke-width="2"/>
      <rect x="34" y="62" width="32" height="5" fill="#1b2638"/><rect x="46" y="62" width="8" height="5" fill="#f8cd6e"/>
      <g fill="#f8cd6e"><circle cx="42" cy="74" r="1.8"/><circle cx="50" cy="74" r="1.8"/><circle cx="58" cy="74" r="1.8"/></g>
      <rect x="24" y="54" width="9" height="26" rx="4" fill="#f0c9a0" stroke="#a8764a" stroke-width="1.4"/>
      <rect x="67" y="54" width="9" height="26" rx="4" fill="#f0c9a0" stroke="#a8764a" stroke-width="1.4"/>
      <rect x="36" y="30" width="28" height="24" rx="4" fill="#f0c9a0" stroke="#a8764a" stroke-width="1.6"/>
      <path d="M36 52 L64 52 L62 60 L38 60Z" fill="#fff" stroke="#c9d6ec" stroke-width="1.4"/>
      <rect x="38" y="52" width="24" height="3" fill="#2a1a0c"/>
      <g class="i-blink"><circle cx="44" cy="40" r="2.2" fill="#2a1a0c"/><circle cx="56" cy="40" r="2.2" fill="#2a1a0c"/></g>
      <path d="M34 22 L66 22 L62 8 L38 8Z" fill="#1b2638" stroke="#0a111d" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="34" y="22" width="32" height="8" rx="2" fill="#c9302a"/>
      <path d="M50 2 l2.4 4.4 4.6.4 -3.4 3 1 4.6 -4.6 -2.6 -4.6 2.6 1 -4.6 -3.4 -3 4.6 -.4z" fill="#f8cd6e" transform="translate(0 -1) scale(.9) translate(5 2)"/>
    </g>
  `);

  /* Ourson */
  Icons.raw.ours = W(`
    <defs>
      <radialGradient id="f" cx=".4" cy=".3" r=".9">
        <stop offset="0" stop-color="#d9a066"/><stop offset="1" stop-color="#9a6130"/>
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="94" rx="30" ry="3.6" fill="#000" opacity=".18"/>
    <g class="i-bob">
      <circle cx="26" cy="22" r="11" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.8"/><circle cx="26" cy="22" r="5.4" fill="#e7c9a3"/>
      <circle cx="74" cy="22" r="11" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.8"/><circle cx="74" cy="22" r="5.4" fill="#e7c9a3"/>
      <ellipse cx="50" cy="72" rx="26" ry="22" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.8"/>
      <ellipse cx="50" cy="76" rx="14" ry="14" fill="#e7c9a3"/>
      <circle cx="24" cy="64" r="8" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.6"/><circle cx="76" cy="64" r="8" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.6"/>
      <circle cx="34" cy="90" r="8" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.6"/><circle cx="66" cy="90" r="8" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.6"/>
      <circle cx="50" cy="38" r="25" fill="url(#f)" stroke="#6a3f1a" stroke-width="1.8"/>
      <ellipse cx="50" cy="46" rx="12" ry="9" fill="#e7c9a3"/>
      <g class="i-blink"><circle cx="40" cy="34" r="2.8" fill="#2a1a0c"/><circle cx="60" cy="34" r="2.8" fill="#2a1a0c"/></g>
      <ellipse cx="50" cy="42" rx="4.4" ry="3.2" fill="#2a1a0c"/>
      <path d="M44 48 Q50 54 56 48" fill="none" stroke="#2a1a0c" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="34" cy="44" r="3" fill="#f0705f" opacity=".5"/><circle cx="66" cy="44" r="3" fill="#f0705f" opacity=".5"/>
      <path d="M30 60 Q50 70 70 60 L70 66 Q50 76 30 66Z" fill="#c9302a"/>
      <path d="M58 66 L62 78 L68 76 L64 64Z" fill="#a51f19"/>
    </g>
  `);

  /* Gui */
  Icons.raw.gui = W(`
    <g class="i-swing" style="transform-origin:50px 6px">
      <path d="M50 6 L50 40" stroke="#6a3f1a" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 40 C36 36 18 42 12 56 C28 60 44 54 50 40Z" fill="#7bc28a" stroke="#2a6e44" stroke-width="2"/>
      <path d="M50 40 C64 36 82 42 88 56 C72 60 56 54 50 40Z" fill="#8fd09c" stroke="#2a6e44" stroke-width="2"/>
      <path d="M50 40 C40 54 34 70 40 82 C52 78 56 56 50 40Z" fill="#7bc28a" stroke="#2a6e44" stroke-width="2"/>
      <path d="M50 40 C60 54 66 70 60 82 C48 78 44 56 50 40Z" fill="#8fd09c" stroke="#2a6e44" stroke-width="2"/>
      <path d="M50 40 L22 54 M50 40 L78 54 M50 40 L42 76 M50 40 L58 76" stroke="#2a6e44" stroke-width="1.2" opacity=".55"/>
      <g class="i-pulse"><circle cx="44" cy="50" r="6.4" fill="#fffbe8" stroke="#d9cfa4" stroke-width="1.4"/><circle cx="42" cy="48" r="1.8" fill="#fff"/></g>
      <g class="i-pulse" style="--d:.5s"><circle cx="57" cy="52" r="6.4" fill="#fffbe8" stroke="#d9cfa4" stroke-width="1.4"/><circle cx="55" cy="50" r="1.8" fill="#fff"/></g>
      <g class="i-pulse" style="--d:1s"><circle cx="50" cy="62" r="6.4" fill="#fffbe8" stroke="#d9cfa4" stroke-width="1.4"/><circle cx="48" cy="60" r="1.8" fill="#fff"/></g>
      <g transform="translate(50 8)">
        <path d="M0 0 C-10 -6 -18 -1 -16 4 C-14 9 -5 7 0 0Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.2"/>
        <path d="M0 0 C10 -6 18 -1 16 4 C14 9 5 7 0 0Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.2"/>
        <circle r="3.4" fill="#f0705f"/>
      </g>
    </g>
  `);

  /* Biscuit étoilé */
  Icons.raw.biscuit = W(`
    <defs>
      <linearGradient id="d" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f0c27a"/><stop offset="1" stop-color="#c78a3e"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="90" rx="34" ry="4" fill="#000" opacity=".16"/>
    <g class="i-float">
      <path d="M50 8 L61 34 L90 36 L68 55 L75 84 L50 69 L25 84 L32 55 L10 36 L39 34Z" fill="url(#d)" stroke="#a06a2a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M50 18 L58 38 L80 40 L63 54 L68 76 L50 64 L32 76 L37 54 L20 40 L42 38Z" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="3 5" stroke-linecap="round" opacity=".9"/>
      <g fill="#d63a30"><circle cx="50" cy="44" r="3.6"/></g>
      <g fill="#1f7352"><circle cx="38" cy="52" r="2.6"/><circle cx="62" cy="52" r="2.6"/><circle cx="50" cy="60" r="2.6"/></g>
      <g fill="#fff" opacity=".9"><circle cx="30" cy="40" r="1.6"/><circle cx="70" cy="40" r="1.6"/><circle cx="42" cy="72" r="1.6"/><circle cx="58" cy="72" r="1.6"/></g>
    </g>
    <path class="i-twinkle" style="--d:.2s" d="M86 12 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
  `);

  /* Petit train */
  Icons.raw.train = W(`
    <defs>
      <linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3a6cb8"/><stop offset="1" stop-color="#16315e"/>
      </linearGradient>
    </defs>
    <path d="M4 86 L96 86" stroke="#7a4a20" stroke-width="3" stroke-linecap="round"/>
    <path d="M10 90 L10 82 M30 90 L30 82 M50 90 L50 82 M70 90 L70 82 M90 90 L90 82" stroke="#5a3a1c" stroke-width="2.4"/>
    <g class="i-bob">
      <g class="i-steam" style="--d:0s"><circle cx="26" cy="12" r="6" fill="#fff" opacity=".7"/></g>
      <g class="i-steam" style="--d:1s"><circle cx="30" cy="8" r="4.6" fill="#fff" opacity=".6"/></g>
      <rect x="18" y="20" width="14" height="18" rx="2" fill="#c9302a" stroke="#6e1410" stroke-width="1.8"/>
      <rect x="14" y="16" width="22" height="6" rx="2" fill="#a51f19"/>
      <rect x="14" y="38" width="46" height="30" rx="5" fill="url(#b)" stroke="#102447" stroke-width="2.2"/>
      <rect x="40" y="26" width="30" height="42" rx="4" fill="#c9302a" stroke="#6e1410" stroke-width="2.2"/>
      <rect x="46" y="32" width="18" height="14" rx="2" fill="#ffe9ad" stroke="#6e1410" stroke-width="1.6"/>
      <rect x="36" y="22" width="38" height="6" rx="2" fill="#a51f19"/>
      <rect x="72" y="44" width="22" height="24" rx="3" fill="#1f7352" stroke="#0f3d2c" stroke-width="2"/>
      <rect x="76" y="34" width="14" height="12" rx="2" fill="#f8cd6e" stroke="#c07a28" stroke-width="1.6"/>
      <rect x="62" y="56" width="10" height="4" fill="#5a3a1c"/>
      <g stroke="#2a1a0c" stroke-width="2.4">
        <circle cx="24" cy="72" r="9" fill="#f8cd6e"/><circle cx="48" cy="74" r="7" fill="#f8cd6e"/><circle cx="62" cy="74" r="7" fill="#f8cd6e"/><circle cx="82" cy="74" r="7" fill="#f8cd6e"/>
      </g>
      <g class="i-spin" style="transform-origin:24px 72px"><path d="M24 64 L24 80 M16 72 L32 72" stroke="#2a1a0c" stroke-width="1.8"/></g>
    </g>
  `);

  /* Pingouin à écharpe */
  Icons.raw.pingouin = W(`
    <ellipse cx="50" cy="94" rx="26" ry="3.6" fill="#000" opacity=".16"/>
    <g class="i-bob">
      <path d="M20 58 C10 66 12 78 22 76 Z" fill="#1b2638"/><path d="M80 58 C90 66 88 78 78 76 Z" fill="#1b2638"/>
      <ellipse cx="50" cy="62" rx="28" ry="32" fill="#1b2638"/>
      <ellipse cx="50" cy="68" rx="18" ry="24" fill="#fff"/>
      <ellipse cx="38" cy="92" rx="9" ry="3.8" fill="#f2862e" stroke="#c76a1c" stroke-width="1.2"/><ellipse cx="62" cy="92" rx="9" ry="3.8" fill="#f2862e" stroke="#c76a1c" stroke-width="1.2"/>
      <circle cx="50" cy="34" r="20" fill="#1b2638"/>
      <ellipse cx="50" cy="38" rx="14" ry="12" fill="#fff"/>
      <g class="i-blink"><circle cx="43" cy="34" r="3.4" fill="#fff"/><circle cx="57" cy="34" r="3.4" fill="#fff"/><circle cx="43.6" cy="34.4" r="1.8" fill="#1b2638"/><circle cx="57.6" cy="34.4" r="1.8" fill="#1b2638"/></g>
      <path d="M44 41 L50 48 L56 41 Q50 38 44 41Z" fill="#f2862e" stroke="#c76a1c" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="38" cy="42" r="2.6" fill="#f0705f" opacity=".55"/><circle cx="62" cy="42" r="2.6" fill="#f0705f" opacity=".55"/>
      <path d="M28 52 Q50 64 72 52 L72 60 Q50 72 28 60Z" fill="#c9302a"/>
      <path d="M28 52 Q50 64 72 52" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="4 4"/>
      <path d="M62 62 L66 82 L74 80 L70 60Z" fill="#a51f19"/>
      <path d="M32 16 C32 8 46 6 52 12 C58 6 68 10 68 18 C58 14 40 14 32 16Z" fill="#c9302a"/>
      <circle cx="50" cy="6" r="4" fill="#fff"/>
    </g>
  `);

  /* Lanterne dorée */
  Icons.raw.lanterne = W(`
    <defs>
      <radialGradient id="h" cx=".5" cy=".6" r=".5">
        <stop offset="0" stop-color="#ffd35f" stop-opacity=".75"/><stop offset="1" stop-color="#ffd35f" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/>
      </linearGradient>
    </defs>
    <circle class="i-pulse" cx="50" cy="58" r="42" fill="url(#h)"/>
    <g class="i-swing" style="transform-origin:50px 6px">
      <path d="M36 22 C36 6 64 6 64 22" fill="none" stroke="#c07a28" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M32 24 L68 24 L62 32 L38 32Z" fill="url(#g)" stroke="#a8691c" stroke-width="2" stroke-linejoin="round"/>
      <path d="M38 32 L62 32 L66 76 L34 76Z" fill="#ffe9ad" fill-opacity=".35" stroke="#a8691c" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 32 L42 76 M56 32 L58 76" stroke="#a8691c" stroke-width="1.6"/>
      <rect x="30" y="76" width="40" height="8" rx="3" fill="url(#g)" stroke="#a8691c" stroke-width="2"/>
      <rect x="45" y="58" width="10" height="18" rx="2" fill="#fff6e4" stroke="#c9b48c" stroke-width="1.4"/>
      <g class="i-flicker"><path d="M50 40 C56 48 58 54 50 60 C42 54 44 48 50 40Z" fill="#ffc83e"/><path d="M50 49 C53 53 53 56 50 59 C47 56 47 53 50 49Z" fill="#fff6c8"/></g>
      <path d="M40 38 L40 68" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  `);

  /* Ange gardien */
  Icons.raw.ange = W(`
    <defs>
      <linearGradient id="w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dbe6f8"/>
      </linearGradient>
      <radialGradient id="h" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#fde3a1" stop-opacity=".55"/><stop offset="1" stop-color="#fde3a1" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle class="i-pulse" cx="50" cy="48" r="46" fill="url(#h)"/>
    <g class="i-float">
      <g class="i-wave" style="transform-origin:46px 58px">
        <path d="M46 58 C28 30 8 36 6 54 C8 66 24 66 34 62 C26 72 36 80 46 72Z" fill="url(#w)" stroke="#b8c9e6" stroke-width="2"/>
        <path d="M40 58 C28 44 18 44 14 52 M38 64 C28 58 20 58 16 62" fill="none" stroke="#b8c9e6" stroke-width="1.6"/>
      </g>
      <g class="i-wave" style="transform-origin:54px 58px;animation-delay:.2s">
        <path d="M54 58 C72 30 92 36 94 54 C92 66 76 66 66 62 C74 72 64 80 54 72Z" fill="url(#w)" stroke="#b8c9e6" stroke-width="2"/>
        <path d="M60 58 C72 44 82 44 86 52 M62 64 C72 58 80 58 84 62" fill="none" stroke="#b8c9e6" stroke-width="1.6"/>
      </g>
      <path d="M36 92 L40 60 C40 54 60 54 60 60 L64 92Z" fill="url(#w)" stroke="#b8c9e6" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 66 L44 90 M56 66 L56 90" stroke="#b8c9e6" stroke-width="1.4"/>
      <circle cx="50" cy="42" r="14" fill="#f4d3b0" stroke="#c99a70" stroke-width="1.6"/>
      <path d="M36 38 C36 26 64 26 64 38 C58 32 42 32 36 38Z" fill="#f8cd6e"/>
      <g class="i-blink"><path d="M43 43 Q45 45 47 43 M53 43 Q55 45 57 43" fill="none" stroke="#6a3f1a" stroke-width="1.6" stroke-linecap="round"/></g>
      <path d="M46 49 Q50 52 54 49" fill="none" stroke="#c9302a" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="40" cy="47" r="2.6" fill="#f0705f" opacity=".5"/><circle cx="60" cy="47" r="2.6" fill="#f0705f" opacity=".5"/>
      <ellipse class="i-pulse" cx="50" cy="22" rx="14" ry="4.4" fill="none" stroke="#f8cd6e" stroke-width="3"/>
    </g>
  `);

  /* Feu d'artifice (bouton rond de l'accueil) */
  (function () {
    function burst(cx, cy, r, n, color, delay) {
      let s = '<g class="i-pulse" style="--d:' + delay + 's">';
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n;
        const x1 = cx + Math.cos(a) * r * .38, y1 = cy + Math.sin(a) * r * .38;
        const x2 = cx + Math.cos(a) * r, y2 = cy + Math.sin(a) * r;
        s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>';
        s += '<circle cx="' + (cx + Math.cos(a) * (r + 5)).toFixed(1) + '" cy="' + (cy + Math.sin(a) * (r + 5)).toFixed(1) + '" r="1.8" fill="' + color + '"/>';
      }
      return s + '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#fff"/></g>';
    }
    Icons.raw.feu = W(
      burst(50, 40, 24, 10, '#f8cd6e', 0) +
      burst(22, 66, 14, 8, '#f0705f', .5) +
      burst(80, 62, 16, 8, '#6aa8ff', 1) +
      '<path d="M50 96 L50 72" stroke="#fde3a1" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round" opacity=".7"/>'
    );
  })();

  /* Horloge du Nouvel An (bouton de décompte) */
  Icons.raw.nye = W(`
    <defs>
      <radialGradient id="f" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe8f7"/></radialGradient>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#e0953a"/></linearGradient>
    </defs>
    <circle cx="24" cy="20" r="9" fill="url(#g)" stroke="#c07a28" stroke-width="2"/>
    <circle cx="76" cy="20" r="9" fill="url(#g)" stroke="#c07a28" stroke-width="2"/>
    <circle cx="50" cy="56" r="37" fill="url(#g)" stroke="#c07a28" stroke-width="2"/>
    <circle cx="50" cy="56" r="31" fill="url(#f)" stroke="#c9b48c" stroke-width="1.6"/>
    <g stroke="#1b2638" stroke-linecap="round">
      <path d="M50 29 L50 33 M77 56 L73 56 M50 83 L50 79 M23 56 L27 56" stroke-width="3"/>
      <path d="M63.5 32.6 L61.5 36 M73.4 42.5 L70 44.5 M73.4 69.5 L70 67.5 M63.5 79.4 L61.5 76 M36.5 79.4 L38.5 76 M26.6 69.5 L30 67.5 M26.6 42.5 L30 44.5 M36.5 32.6 L38.5 36" stroke-width="1.6"/>
    </g>
    <path d="M50 56 L50 36" stroke="#1b2638" stroke-width="4" stroke-linecap="round" transform="rotate(-6 50 56)"/>
    <path d="M50 56 L50 31" stroke="#1b2638" stroke-width="3" stroke-linecap="round" transform="rotate(-2 50 56)"/>
    <g class="i-spin" style="transform-box:view-box;transform-origin:50px 56px;animation-duration:6s">
      <path d="M50 62 L50 28" stroke="#d63a30" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="28" r="2.4" fill="#d63a30"/>
    </g>
    <circle cx="50" cy="56" r="3.6" fill="#1b2638"/>
    <path class="i-twinkle" style="--d:.2s" d="M92 40 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" fill="#fde3a1"/>
    <path class="i-twinkle" style="--d:1.1s" d="M8 44 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fff"/>
  `);
})();

;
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
          else if (k === 'style' && typeof v === 'object') {
            // Les variables CSS (--x) exigent setProperty : Object.assign les ignorerait
            Object.keys(v).forEach(function (name) {
              if (name.indexOf('--') === 0) node.style.setProperty(name, v[name]);
              else node.style[name] = v[name];
            });
          }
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

;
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

;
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
      /* 31 déc., 1er et 2 janvier */
      return (n.getMonth() === 11 && n.getDate() === 31) ||
             (n.getMonth() === 0 && n.getDate() <= 2);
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

;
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

    /** Baisse (true) ou rend (false) le volume de la musique pendant le décompte */
    duck(on) {
      if (!ctx || !master || !playing) return;
      const v = window.AventData.CONFIG.volume;
      fade(on ? v * 0.22 : v, 0.8);
    },

    /** Tic du décompte : plus aigu et plus fort à l'approche de zéro */
    count(n) {
      if (!sfxReady()) return;
      const t = ctx.currentTime + 0.01;
      const urgent = n <= 10;
      sfxTone(urgent ? 620 + (10 - n) * 60 : 480, t, 0.22, urgent ? 0.07 : 0.04, 'sine');
      if (n <= 5) sfxTone(110, t, 0.3, 0.16, 'sine');
    },

    /** Fanfare de minuit : accord brillant qui s'envole + coup grave */
    newYear() {
      if (!sfxReady()) return;
      const t = ctx.currentTime + 0.02;
      [['C5', 0], ['E5', 0], ['G5', 0], ['C6', 0.05], ['E6', 0.14], ['G6', 0.24], ['C7', 0.36]].forEach(function (n) {
        sfxTone(freq(n[0]), t + n[1], 1.5, 0.085, 'triangle');
      });
      sfxTone(65.41, t, 1.0, 0.2, 'sine');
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

  /** Une note simple, directement sur la sortie (indépendante de la musique) */
  function sfxTone(f, t, dur, vol, type) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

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

;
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

;
/* ==========================================================
   GUIRLANDE DE NOËL ANIMÉE
   Fil de sapin en festons sur toute la largeur, ampoules qui
   clignotent en chenillard, baies rouges, étoiles dorées aux
   attaches, léger balancement. Reconstruite au redimensionnement.
   ========================================================== */
(function () {
  'use strict';

  const COLORS = ['#e04a3f', '#f8cd6e', '#4ad6b0', '#6aa8ff', '#f0705f', '#fde3a1'];
  let host = null;

  function quad(p0, p1, p2, t) {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
    };
  }

  function star(cx, cy, r) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 ? r * .45 : r;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rad).toFixed(1) + ' ' + (cy + Math.sin(a) * rad).toFixed(1);
    }
    return d + 'Z';
  }

  function build() {
    if (!host) return;
    const w = window.innerWidth;
    const compact = w < 520;
    const swagW = compact ? 150 : Util.clamp(w / 7, 170, 240);
    const swags = Math.max(2, Math.round(w / swagW));
    const sw = w / swags;
    const sag = compact ? 26 : 36;
    const y0 = 5;
    const height = y0 + sag + 46;

    let wire = '';
    let needles = '';
    let bulbs = '';
    let extras = '';
    let n = 0;

    for (let s = 0; s < swags; s++) {
      const p0 = { x: s * sw, y: y0 };
      const p2 = { x: (s + 1) * sw, y: y0 };
      const p1 = { x: s * sw + sw / 2, y: y0 + sag * 2 };
      const d = 'M' + p0.x + ' ' + p0.y + ' Q' + p1.x + ' ' + p1.y + ' ' + p2.x + ' ' + p2.y;

      wire += '<path d="' + d + '" fill="none" stroke="#0c3324" stroke-width="5" stroke-linecap="round"/>';
      needles += '<path d="' + d + '" fill="none" stroke="#1f7352" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="1.5 3.2"/>';
      needles += '<path d="' + d + '" fill="none" stroke="#2d9468" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="1 6" stroke-dashoffset="2"/>';

      const count = compact ? 5 : 7;
      for (let k = 1; k <= count; k++) {
        const t = k / (count + 1);
        const p = quad(p0, p1, p2, t);
        const c = COLORS[n % COLORS.length];
        const delay = ((n % 6) * .38).toFixed(2);
        const len = 9 + (n % 3) * 3;
        bulbs +=
          '<g class="g-bulb" style="--d:' + delay + 's;--c:' + c + '">' +
          '<line x1="' + p.x.toFixed(1) + '" y1="' + p.y.toFixed(1) + '" x2="' + p.x.toFixed(1) + '" y2="' + (p.y + 3).toFixed(1) + '" stroke="#0c3324" stroke-width="1.4"/>' +
          '<rect x="' + (p.x - 2.4).toFixed(1) + '" y="' + (p.y + 2).toFixed(1) + '" width="4.8" height="4.6" rx="1" fill="#2c3a52"/>' +
          '<circle class="g-halo" cx="' + p.x.toFixed(1) + '" cy="' + (p.y + 6 + len / 2).toFixed(1) + '" r="' + (len + 3) + '" fill="' + c + '"/>' +
          '<path d="M' + (p.x - 3.6).toFixed(1) + ' ' + (p.y + 6.4).toFixed(1) +
          ' C' + (p.x - 4.4).toFixed(1) + ' ' + (p.y + 6 + len).toFixed(1) + ' ' + (p.x + 4.4).toFixed(1) + ' ' + (p.y + 6 + len).toFixed(1) + ' ' + (p.x + 3.6).toFixed(1) + ' ' + (p.y + 6.4).toFixed(1) +
          'Z" fill="' + c + '" stroke="#fff" stroke-opacity=".45" stroke-width=".8"/>' +
          '<ellipse cx="' + (p.x - 1.2).toFixed(1) + '" cy="' + (p.y + 9).toFixed(1) + '" rx=".9" ry="2" fill="#fff" opacity=".7"/>' +
          '</g>';
        n++;
        // baies entre deux ampoules
        if (k < count && k % 2 === 0) {
          const q = quad(p0, p1, p2, (k + .5) / (count + 1));
          extras += '<circle cx="' + q.x.toFixed(1) + '" cy="' + (q.y + 1.5).toFixed(1) + '" r="2.6" fill="#d63a30" stroke="#8f1a15" stroke-width=".8"/>' +
            '<circle cx="' + (q.x - .8).toFixed(1) + '" cy="' + (q.y + .6).toFixed(1) + '" r=".8" fill="#fff" opacity=".85"/>';
        }
      }

      // Étoile dorée à l'attache
      extras += '<g class="g-star" style="--d:' + (s * .5).toFixed(2) + 's"><path d="' + star(p0.x, p0.y + 2, 6.4) + '" fill="#f8cd6e" stroke="#c07a28" stroke-width=".9" stroke-linejoin="round"/></g>';
    }
    extras += '<g class="g-star"><path d="' + star(w, y0 + 2, 6.4) + '" fill="#f8cd6e" stroke="#c07a28" stroke-width=".9" stroke-linejoin="round"/></g>';

    host.innerHTML =
      '<svg class="garland-svg" width="' + w + '" height="' + height + '" viewBox="0 0 ' + w + ' ' + height + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g class="garland-sway">' + wire + needles + extras + bulbs + '</g></svg>';
  }

  const Garland = {
    init(el) {
      host = el;
      build();
      window.addEventListener('resize', Util.debounce(build, 150));
    },
    show(on) { if (host) host.classList.toggle('is-hidden', !on); }
  };

  window.AventGarland = Garland;
})();

;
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
      big: !!o.big,
      mini: !!o.mini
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
    const k = r.big ? 1.25 : (r.mini ? 0.72 : 1);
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
      if (p >= 1) { rockets.splice(i, 1); explode({ x: r.x, y: r.y, palette: r.palette, type: r.type, big: r.big, mini: r.mini }); }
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

  /* Mini spectacle : petites gerbes rapprochées, sans décompte ni message */
  let miniLen = 0;
  function scheduleMini(dt) {
    clock += dt;
    if (clock >= miniLen) { phase = 'tail'; return; }
    if (clock >= nextLaunch) {
      const n = Math.random() > .55 ? 2 : 1;
      for (let i = 0; i < n; i++) {
        launch({ mini: true, type: Util.pick(TYPES), x: Util.rand(W * .1, W * .9), ty: Util.rand(H * .1, H * .46) });
      }
      nextLaunch = clock + Util.rand(.26, .55);
    }
  }

  function tick(ts) {
    if (!running) return;
    const dt = Math.min(.05, (ts - last) / 1000 || 0);
    last = ts;
    if (phase === 'show' || phase === 'tail') scheduleShow(dt);
    else if (phase === 'mini') scheduleMini(dt);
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
      overlay.classList.remove('is-mini');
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

    /** Mini feux d'artifice (sans forcer la nuit) : utilisé à minuit */
    mini(seconds, onEnd) {
      if (running || !overlay) return false;
      running = true;
      onEndCb = onEnd || null;
      rockets = []; sparks = []; flashes = []; clearTimers();
      clock = 0; nextLaunch = 0; finaleDone = true; miniLen = seconds || 12;
      phase = 'mini';
      resize();
      overlay.classList.add('is-mini');
      overlay.hidden = false;
      requestAnimationFrame(function () { overlay.classList.add('is-visible'); });
      if (window.AventAudio) window.AventAudio.unlock();
      last = performance.now();
      requestAnimationFrame(tick);
      return true;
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
        setTimeout(function () { if (!running) { overlay.hidden = true; overlay.classList.remove('is-mini'); } }, 700);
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

;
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

;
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

;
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

;
/* ==========================================================
   CASE 24 — Le sapin et ses cadeaux
   Sapin SVG illuminé (étoile, boules, guirlandes, lumières) et
   8 cadeaux à déballer un par un. Chaque cadeau révèle une icône
   et un petit texte. L'état est sauvegardé dans le localStorage.
   Quand tout est ouvert : finale avec feux d'artifice.
   ========================================================== */
(function () {
  'use strict';

  let scene, treeEl, giftsEl, counterEl;
  let open = false;
  let onCloseCb = null;
  let busy = false;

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

  /* ---------- Le sapin ---------- */
  const TIERS = [
    { ax: 150, ay: 34,  by: 150, hw: 70 },
    { ax: 150, ay: 92,  by: 232, hw: 100 },
    { ax: 150, ay: 152, by: 314, hw: 130 },
    { ax: 150, ay: 212, by: 388, hw: 150 }
  ];

  function halfWidthAt(t, y) {
    return t.hw * Util.clamp((y - t.ay) / (t.by - t.ay), 0, 1);
  }

  function treeSvg() {
    const rnd = seeded(2412);
    let s = '<svg viewBox="0 0 300 430" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">';
    s += '<defs>' +
      '<linearGradient id="trG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d9468"/><stop offset="1" stop-color="#0f4a34"/></linearGradient>' +
      '<linearGradient id="trD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".5" stop-color="#000" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="trH" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fde3a1" stop-opacity=".55"/><stop offset="1" stop-color="#fde3a1" stop-opacity="0"/></radialGradient>' +
      '</defs>';

    // Halo derrière le sapin
    s += '<circle class="i-pulse" cx="150" cy="210" r="190" fill="url(#trH)"/>';

    // Tronc
    s += '<rect x="132" y="384" width="36" height="34" rx="3" fill="#6a3f1a" stroke="#3f2810" stroke-width="2"/>';

    // Étages (du bas vers le haut)
    for (let i = TIERS.length - 1; i >= 0; i--) {
      const t = TIERS[i];
      const d = 'M' + t.ax + ' ' + t.ay + ' L' + (t.ax - t.hw) + ' ' + t.by +
        ' Q' + t.ax + ' ' + (t.by + 20) + ' ' + (t.ax + t.hw) + ' ' + t.by + ' Z';
      s += '<path d="' + d + '" fill="url(#trG)" stroke="#0a2a1e" stroke-width="3" stroke-linejoin="round"/>';
      s += '<path d="' + d + '" fill="url(#trD)"/>';
      // neige sur les pointes
      const sy = t.ay + (t.by - t.ay) * .2;
      const sw = halfWidthAt(t, sy);
      s += '<path d="M' + t.ax + ' ' + t.ay + ' L' + (t.ax + sw) + ' ' + sy + ' Q' + (t.ax + sw * .5) + ' ' + (sy + 8) + ' ' + t.ax + ' ' + (sy + 4) +
        ' Q' + (t.ax - sw * .5) + ' ' + (sy + 8) + ' ' + (t.ax - sw) + ' ' + sy + ' Z" fill="#f4f8ff" opacity=".92"/>';
    }

    // Guirlandes dorées
    [[96, 0], [128, 0], [178, 1], [218, 1], [262, 2], [302, 2], [338, 3], [372, 3]].forEach(function (g) {
      const t = TIERS[g[1]];
      const hw = halfWidthAt(t, g[0]) - 6;
      s += '<path d="M' + (t.ax - hw) + ' ' + g[0] + ' Q' + t.ax + ' ' + (g[0] + 26) + ' ' + (t.ax + hw) + ' ' + g[0] +
        '" fill="none" stroke="#f8cd6e" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 7"/>';
    });

    // Lumières
    const lightColors = ['#f8cd6e', '#e04a3f', '#6aa8ff', '#4ad6b0', '#f0705f'];
    for (let i = 0; i < 40; i++) {
      const t = TIERS[Math.floor(rnd() * TIERS.length)];
      const y = t.ay + 14 + rnd() * (t.by - t.ay - 26);
      const hw = halfWidthAt(t, y) - 10;
      const x = t.ax + (rnd() * 2 - 1) * hw;
      s += '<circle class="t-light" style="--d:' + (rnd() * 2.2).toFixed(2) + 's" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) +
        '" r="3.2" fill="' + lightColors[i % lightColors.length] + '"/>';
    }

    // Boules suspendues
    const ballColors = ['#e04a3f', '#f8cd6e', '#6aa8ff', '#e04a3f', '#f0705f', '#fde3a1'];
    for (let i = 0; i < 12; i++) {
      const t = TIERS[1 + Math.floor(rnd() * 3)];
      const y = t.ay + 30 + rnd() * (t.by - t.ay - 46);
      const hw = halfWidthAt(t, y) - 18;
      const x = t.ax + (rnd() * 2 - 1) * hw;
      const c = ballColors[i % ballColors.length];
      s += '<g class="t-ball" style="--d:' + (rnd() * 3).toFixed(2) + 's">' +
        '<line x1="' + x.toFixed(1) + '" y1="' + (y - 9).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (y - 4).toFixed(1) + '" stroke="#f8cd6e" stroke-width="1.4"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 3).toFixed(1) + '" r="8" fill="' + c + '" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/>' +
        '<ellipse cx="' + (x - 2.6).toFixed(1) + '" cy="' + (y - .5).toFixed(1) + '" rx="2" ry="3.2" fill="#fff" opacity=".6"/></g>';
    }

    // Étoile
    let star = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 11 : 24;
      star += (i ? 'L' : 'M') + (150 + Math.cos(a) * r).toFixed(1) + ' ' + (22 + Math.sin(a) * r).toFixed(1);
    }
    s += '<path class="t-star" d="' + star + 'Z" fill="#fde3a1" stroke="#e0953a" stroke-width="2.4" stroke-linejoin="round"/>';
    return s + '</svg>';
  }

  /* ---------- Un cadeau ---------- */
  function giftSvg(paper) {
    const a = paper[0], b = paper[1];
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<g class="g-wrap">' +
      '<ellipse cx="50" cy="95" rx="38" ry="4" fill="#000" opacity=".22"/>' +
      '<rect x="14" y="46" width="72" height="46" rx="4" fill="' + a + '" stroke="#000" stroke-opacity=".3" stroke-width="2"/>' +
      '<rect x="44" y="46" width="12" height="46" fill="' + b + '"/>' +
      '<rect x="14" y="46" width="72" height="9" fill="#000" opacity=".12"/>' +
      '<g class="g-glow"><ellipse cx="50" cy="46" rx="32" ry="11" fill="#ffe9ad"/><ellipse cx="50" cy="46" rx="20" ry="6" fill="#fff"/></g>' +
      '<g class="g-lid">' +
      '<rect x="9" y="32" width="82" height="17" rx="4" fill="' + a + '" stroke="#000" stroke-opacity=".3" stroke-width="2"/>' +
      '<rect x="44" y="32" width="12" height="17" fill="' + b + '"/>' +
      '<path d="M50 32 C36 16 20 20 25 29 C29 35 43 35 50 32Z" fill="' + b + '" stroke="#000" stroke-opacity=".3" stroke-width="1.6"/>' +
      '<path d="M50 32 C64 16 80 20 75 29 C71 35 57 35 50 32Z" fill="' + b + '" stroke="#000" stroke-opacity=".3" stroke-width="1.6"/>' +
      '<circle cx="50" cy="32" r="5" fill="' + b + '" stroke="#000" stroke-opacity=".3" stroke-width="1.6"/>' +
      '</g></g></svg>';
  }

  function buildGifts() {
    giftsEl.innerHTML = '';
    const list = window.AventData.GIFTS;
    list.forEach(function (g, i) {
      const done = window.AventStorage.isGiftOpened(g.id);
      const btn = Util.el('button', {
        class: 'gift' + (done ? ' is-open' : ' is-new'),
        type: 'button',
        'data-gift': g.id,
        style: { '--i': String(i) },
        'aria-label': 'Cadeau ' + (i + 1) + (done ? ', ouvert : ' + g.title : ', à ouvrir')
      });
      btn.innerHTML = giftSvg(g.paper) + '<div class="g-mini">' + (done ? window.Icons.render(g.icon) : '') + '</div>';
      giftsEl.appendChild(btn);
    });
    updateCounter();
  }

  function updateCounter() {
    const total = window.AventData.GIFTS.length;
    const n = window.AventStorage.getGifts().length;
    counterEl.textContent = n + ' / ' + total + (n === 1 ? ' cadeau ouvert' : ' cadeaux ouverts');
  }

  function allOpened() {
    return window.AventStorage.getGifts().length >= window.AventData.GIFTS.length;
  }

  /* ---------- Ouverture d'un cadeau ---------- */
  function onGiftClick(btn) {
    if (busy) return;
    const id = btn.getAttribute('data-gift');
    const g = window.AventData.GIFTS.filter(function (x) { return x.id === id; })[0];
    if (!g) return;
    busy = true;

    const wasOpen = window.AventStorage.isGiftOpened(id);
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 3;

    if (!wasOpen) {
      window.AventStorage.markGiftOpened(id);
      btn.classList.remove('is-new');
      const mini = Util.$('.g-mini', btn);
      mini.innerHTML = window.Icons.render(g.icon);
      btn.classList.add('is-open');
      btn.setAttribute('aria-label', 'Cadeau ouvert : ' + g.title);
      window.AventAudio.gift();
      window.AventFX.sparkles(cx, cy, 20);
      Util.vibrate(25);
      updateCounter();
    }

    Util.wait(wasOpen ? 0 : 650).then(function () {
      return window.AventModal.gift.open(g, {
        onClose: function () {
          busy = false;
          if (allOpened() && !window.AventStorage.isFinaleSeen()) showFinale();
        }
      });
    }).catch(function () { busy = false; });
  }

  /* ---------- Finale ---------- */
  function showFinale() {
    const fin = document.getElementById('finale');
    window.AventStorage.markFinaleSeen();
    fin.hidden = false;
    Util.nextFrame().then(function () { fin.classList.add('is-visible'); });
    window.AventAudio.finale();
    window.AventFX.fireworkShow(9);
    window.AventBackground.pulse(1.2);
  }

  function closeFinale() {
    const fin = document.getElementById('finale');
    fin.classList.remove('is-visible');
    setTimeout(function () { fin.hidden = true; }, 700);
  }

  /* ---------- API ---------- */
  const Tree = {
    init() {
      scene = document.getElementById('tree-scene');
      treeEl = document.getElementById('tree');
      giftsEl = document.getElementById('gifts');
      counterEl = document.getElementById('tree-counter');

      document.getElementById('tree-back').addEventListener('click', function () { Tree.close(); });
      giftsEl.addEventListener('click', function (e) {
        const b = e.target.closest ? e.target.closest('.gift') : null;
        if (b) onGiftClick(b);
      });
      document.getElementById('finale-close').addEventListener('click', closeFinale);

      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || !open) return;
        if (window.AventModal.gift.isOpen()) return;
        const fin = document.getElementById('finale');
        if (!fin.hidden) { closeFinale(); return; }
        Tree.close();
      });
    },

    isOpen() { return open; },

    open(cb) {
      if (open) return Promise.resolve();
      open = true;
      busy = false;
      onCloseCb = cb || null;
      treeEl.innerHTML = treeSvg();
      buildGifts();
      scene.hidden = false;
      window.AventBackground.setMood('tree');
      return Util.nextFrame().then(function () { scene.classList.add('is-visible'); });
    },

    close() {
      if (!open) return Promise.resolve();
      open = false;
      scene.classList.remove('is-visible');
      window.AventBackground.setMood('calendar');
      return Util.wait(Util.prefersReducedMotion() ? 20 : 800).then(function () {
        scene.hidden = true;
        const cb = onCloseCb;
        onCloseCb = null;
        if (typeof cb === 'function') cb();
      });
    }
  };

  window.AventTree = Tree;
})();

;
/* ==========================================================
   LE PÈRE NOËL — passage du traîneau le soir du 24 décembre
   Dès 17 h le 24, le traîneau (8 rennes + Rudolph au nez rouge)
   traverse lentement tout l'écran, dans le ciel derrière la
   maison, avec une traînée d'étincelles et des clochettes
   dont le son suit le passage (gauche → droite, ou inverse).
   Premier passage 3,5 s après l'arrivée, puis toutes les 2 à 3 min.
   Test : ajouter ?santa=1 à l'adresse (n'importe quelle date).
   ========================================================== */
(function () {
  'use strict';

  const VB_W = 740;
  const VB_H = 140;
  const FLIGHT_MS = 26000;

  let layer = null;
  let flying = false;
  let nextAt = 0;
  let forced = false;
  let trailTimer = null;

  /* ---------- Dessin ---------- */
  function reindeer(i, rudolph) {
    const x = 190 + i * 58;
    const y = 66 - Math.round(7 * Math.sin(i * .8));
    const d = (i * .09).toFixed(2) + 's';
    let s = '<g transform="translate(' + x + ' ' + y + ')"><g class="rd" style="--d:' + d + '">';

    // pattes (derrière puis devant)
    s += '<path class="rd-leg b" style="--d:' + d + '" d="M20 34 L14 46 L16 58"/>';
    s += '<path class="rd-leg a" style="--d:' + d + '" d="M25 35 L29 48 L26 58"/>';
    s += '<path class="rd-leg a" style="--d:' + d + '" d="M38 35 L33 47 L36 58"/>';
    s += '<path class="rd-leg b" style="--d:' + d + '" d="M43 34 L47 46 L45 57"/>';

    // corps, cou, tête, queue, oreille
    s += '<ellipse class="sil" cx="30" cy="28" rx="20" ry="9"/>';
    s += '<path class="sil" d="M44 24 C50 20 54 14 56 8 L63 11 C61 20 56 28 48 34Z"/>';
    s += '<ellipse class="sil" cx="63" cy="8" rx="8" ry="4.6" transform="rotate(-18 63 8)"/>';
    s += '<circle class="sil" cx="9" cy="24" r="3.2"/>';
    s += '<path class="sil" d="M58 4 L55 -2 L61 1Z"/>';

    // bois
    s += '<path class="rd-ant" d="M61 3 L58 -8 M58 -8 L53 -12 M58 -8 L61 -13 M64 2 L67 -9 M67 -9 L63 -13 M67 -9 L71 -12"/>';

    // collier rouge + grelot doré
    s += '<path d="M51 14 L56 21" stroke="#d63a30" stroke-width="2.2" stroke-linecap="round" fill="none"/>';
    s += '<circle class="rd-bell" cx="56" cy="22.5" r="1.9" fill="#f8cd6e"/>';

    if (rudolph) {
      s += '<circle class="rudolph-glow" cx="71" cy="9.5" r="9" fill="#ff3b30"/>';
      s += '<circle cx="71" cy="9.5" r="3.2" fill="#ff5a4d" stroke="#fff" stroke-opacity=".7" stroke-width=".7"/>';
    }
    return s + '</g></g>';
  }

  function sleigh() {
    return '<g transform="translate(6 46)">' +
      // patins
      '<path d="M0 78 Q-8 70 4 64 L150 64 Q162 64 160 52" fill="none" stroke="#f8cd6e" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M18 64 L18 52 M62 64 L62 52 M120 64 L120 52" stroke="#f8cd6e" stroke-width="3" stroke-linecap="round"/>' +
      // sac de cadeaux
      '<path d="M16 28 C4 8 24 -6 46 4 C62 10 58 26 56 30Z" fill="#7a4a20" stroke="#f8cd6e" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<rect x="40" y="-8" width="16" height="14" rx="2" fill="#2c5aa0" stroke="#f8cd6e" stroke-width="1.4"/>' +
      '<rect x="46" y="-8" width="4" height="14" fill="#f8cd6e"/>' +
      '<rect x="60" y="-2" width="14" height="12" rx="2" fill="#1f7352" stroke="#f8cd6e" stroke-width="1.4"/>' +
      '<rect x="65" y="-2" width="4" height="12" fill="#f0705f"/>' +
      // coque
      '<path d="M10 22 Q6 54 38 56 L132 56 Q154 54 158 34 L158 18 Q116 30 70 28 Q34 28 10 22Z" fill="#b3261e" stroke="#f8cd6e" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M12 33 Q80 46 156 31" fill="none" stroke="#f8cd6e" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M24 46 Q80 54 146 44" fill="none" stroke="#f8cd6e" stroke-width="1.6" stroke-dasharray="1 6" stroke-linecap="round"/>' +
      // le Père Noël
      '<g transform="translate(104 4)">' +
      '<path d="M-12 28 C-14 10 -6 0 6 0 C18 0 22 10 20 28Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.4"/>' +
      '<rect x="-12" y="18" width="32" height="4" fill="#1b2638"/>' +
      '<rect x="3" y="17.4" width="6" height="5.2" rx="1" fill="#f8cd6e"/>' +
      '<path d="M16 8 L36 15" stroke="#d63a30" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="38" cy="15.5" r="3.6" fill="#fff"/>' +
      '<circle cx="6" cy="-8" r="8" fill="#f0c9a0"/>' +
      '<path d="M-1 -6 C-2 6 14 6 13 -6 C10 -2 2 -2 -1 -6Z" fill="#fff"/>' +
      '<circle cx="3" cy="-9" r="1.1" fill="#1b2638"/><circle cx="9" cy="-9" r="1.1" fill="#1b2638"/>' +
      '<path d="M-3 -12 C-2 -26 14 -26 15 -12Z" fill="#d63a30" stroke="#8f1a15" stroke-width="1.2"/>' +
      '<rect x="-4" y="-14" width="20" height="4.4" rx="2.2" fill="#fff"/>' +
      '<circle class="santa-pom" cx="18" cy="-23" r="3.4" fill="#fff"/>' +
      '</g>' +
      '</g>';
  }

  function svg() {
    let s = '<svg viewBox="0 0 ' + VB_W + ' ' + VB_H + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">';
    // rênes
    s += '<path d="M168 98 C300 84 480 82 700 80" fill="none" stroke="#f8cd6e" stroke-opacity=".7" stroke-width="1.3"/>';
    for (let i = 8; i >= 0; i--) s += reindeer(i, i === 8);
    s += sleigh();
    return s + '</svg>';
  }

  /* ---------- Règles ---------- */
  function isEvening() {
    const n = window.AventDates.now();
    const eve = n.getFullYear() === window.AventData.CONFIG.year && n.getMonth() === 11 && n.getDate() === 24;
    return eve && window.AventDates.hourFloat() >= 17;
  }

  function eligible() {
    return forced || isEvening();
  }

  /* ---------- Vol ---------- */
  function cleanup(node) {
    flying = false;
    clearInterval(trailTimer);
    trailTimer = null;
    window.AventAudio.stopBells();
    if (node && node.parentNode) node.parentNode.removeChild(node);
  }

  function fly(opts) {
    const o = opts || {};
    if (!layer || flying || Util.prefersReducedMotion()) return false;
    flying = true;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const dir = o.dir != null ? (o.dir < 0 ? -1 : 1) : (Math.random() < .5 ? 1 : -1);
    const width = Util.clamp(W * .7, 330, 840);
    const top = Util.clamp(H * (.07 + Math.random() * .1), 56, H * .2);
    const dur = o.duration || FLIGHT_MS;

    const node = Util.el('div', { class: 'santa-fly', style: { width: width + 'px', top: top + 'px' } });
    node.innerHTML = '<div class="santa-bob" style="transform:scaleX(' + dir + ')">' + svg() + '</div>';
    layer.appendChild(node);

    const from = dir > 0 ? -width - 40 : W + 40;
    const to = dir > 0 ? W + 40 : -width - 40;
    const anim = node.animate(
      [{ transform: 'translate3d(' + from + 'px,0,0)' }, { transform: 'translate3d(' + to + 'px,0,0)' }],
      { duration: dur, easing: 'linear', fill: 'forwards' }
    );

    window.AventAudio.bells(dur / 1000, dir);
    setTimeout(function () {
      if (flying) Util.toast('Ho ho ho ! Le Père Noël fait sa tournée…', 3800);
    }, 2200);

    // Traînée d'étincelles derrière le traîneau
    trailTimer = setInterval(function () {
      const r = node.getBoundingClientRect();
      const x = dir > 0 ? r.left + r.width * .03 : r.right - r.width * .03;
      if (x < -20 || x > window.innerWidth + 20) return;
      window.AventFX.sparkles(x, r.top + r.height * .64, 2);
    }, 150);

    anim.onfinish = function () { cleanup(node); };
    anim.oncancel = function () { cleanup(node); };
    return true;
  }

  /* ---------- Planification ---------- */
  function check() {
    if (flying || document.hidden) return;
    if (window.AventFireworks && window.AventFireworks.isRunning()) return;
    if (!eligible()) return;
    const now = Date.now();
    if (now < nextAt) return;
    if (fly()) nextAt = now + FLIGHT_MS + 120000 + Math.random() * 60000;
  }

  const Santa = {
    init() {
      layer = document.getElementById('santa-layer');
      try { forced = new URLSearchParams(window.location.search).get('santa') === '1'; } catch (e) { forced = false; }
      nextAt = Date.now() + 3500;
      setInterval(check, 2500);
    },
    isEvening: isEvening,
    /** Lance un passage tout de suite (utile pour les tests) */
    fly: fly,
    isFlying() { return flying; }
  };

  window.AventSanta = Santa;
})();

;
/* ==========================================================
   COMPTE À REBOURS DE LA NOUVELLE ANNÉE
   Bouton rond à côté du feu d'artifice → écran de décompte jusqu'au
   1er janvier à minuit (jours / heures / minutes / secondes).
   Pendant les 20 dernières secondes : gros chiffres animés, ondes de
   choc, étincelles et une VOIX qui compte « vingt, dix-neuf… un »
   (synthèse vocale du navigateur), puis « Bonne année 2027 ! »,
   fanfare, confettis et mini feux d'artifice.
   L'écran s'ouvre tout seul 20 secondes avant minuit si la page est ouverte.
   Test : ?countdown=25 règle la fin dans 25 secondes.
   ========================================================== */
(function () {
  'use strict';

  const FINAL_SECONDS = 20;
  const RING_C = 2 * Math.PI * 130;
  const VOICE_KEY = 'avent:nyevoice';
  const WORDS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze',
    'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'];

  let year = 0;
  let target = 0;
  let overlay = null;
  let els = {};
  let isOpen = false;
  let mode = 'wait';          // wait | final | done
  let lastN = -1;
  let lastUnits = {};
  let celebrated = false;
  let dismissed = false;
  let autoOpened = false;
  let voiceOn = true;
  let frVoice = null;
  let loopTimer = null;
  let labelTimer = null;
  let timers = [];

  const pad = function (n) { return n < 10 ? '0' + n : String(n); };
  function later(fn, ms) { const id = setTimeout(function () { timers = timers.filter(function (t) { return t !== id; }); fn(); }, ms); timers.push(id); }
  function clearLater() { timers.forEach(clearTimeout); timers = []; }
  function remaining() { return target - Date.now(); }

  /* ---------- Voix ---------- */
  function loadVoice() {
    if (!('speechSynthesis' in window)) return;
    const all = window.speechSynthesis.getVoices();
    if (!all.length) return;
    const fr = all.filter(function (v) { return /^fr/i.test(v.lang); });
    frVoice = fr.filter(function (v) { return /google|amélie|amelie|thomas|audrey|marie|aurelie/i.test(v.name); })[0] || fr[0] || null;
  }

  function say(text, opts) {
    if (!voiceOn || !('speechSynthesis' in window)) return;
    try {
      const o = opts || {};
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'fr-FR';
      if (frVoice) u.voice = frVoice;
      u.rate = o.rate || 1.05;
      u.pitch = o.pitch || 1;
      u.volume = 1;
      const s = window.speechSynthesis;
      if (s.speaking || s.pending) s.cancel();
      s.speak(u);
    } catch (e) { /* ignore */ }
  }

  /** Amorce la synthèse vocale pendant un geste de l'utilisateur */
  function primeVoice() {
    if (!('speechSynthesis' in window)) return;
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      window.speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }

  function setVoice(on) {
    voiceOn = on;
    if (els.voice) els.voice.setAttribute('aria-pressed', on ? 'true' : 'false');
    try { window.localStorage.setItem(VOICE_KEY, on ? '1' : '0'); } catch (e) { /* ignore */ }
    if (!on && 'speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
  }

  /* ---------- Construction de l'écran ---------- */
  function build() {
    overlay = Util.el('div', { id: 'nye', class: 'nye', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Compte à rebours de la nouvelle année' });
    overlay.hidden = true;

    let stars = '';
    for (let i = 0; i < 70; i++) {
      stars += '<i style="--x:' + (Math.random() * 100).toFixed(1) + '%;--y:' + (Math.random() * 100).toFixed(1) + '%;--s:' +
        (1 + Math.random() * 2.2).toFixed(1) + 'px;--t:' + (2 + Math.random() * 3).toFixed(1) + 's;--d:' + (Math.random() * 4).toFixed(1) + 's"></i>';
    }

    let ticks = '';
    for (let i = 0; i < 60; i++) {
      ticks += '<line x1="150" y1="' + (i % 5 === 0 ? 2 : 6) + '" x2="150" y2="12" transform="rotate(' + i * 6 + ' 150 150)"/>';
    }

    overlay.innerHTML =
      '<div class="nye-stars" aria-hidden="true">' + stars + '</div>' +
      '<div class="nye-flash" aria-hidden="true"></div>' +
      '<button class="icon-btn nye-close" type="button" aria-label="Fermer le compte à rebours">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>' +
      '<button class="icon-btn nye-voice" type="button" aria-pressed="true" aria-label="Activer ou couper la voix du décompte">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3z" fill="currentColor"/><path d="M6 11a6 6 0 0012 0M12 17v4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>' +
      '<span class="nye-voice-off" aria-hidden="true"></span></button>' +
      '<div class="nye-stage">' +
      '<p class="eyebrow nye-eyebrow">Compte à rebours</p>' +
      '<h2 class="nye-title">Cap sur <em>' + year + '</em></h2>' +
      '<div class="nye-dial">' +
      '<svg class="nye-ring" viewBox="0 0 300 300" aria-hidden="true">' +
      '<defs><linearGradient id="nyeGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde3a1"/><stop offset="1" stop-color="#f2862e"/></linearGradient></defs>' +
      '<g class="nye-ticks">' + ticks + '</g>' +
      '<circle class="nye-ring-track" cx="150" cy="150" r="130"/>' +
      '<circle class="nye-ring-fg" cx="150" cy="150" r="130" style="--c:' + RING_C.toFixed(2) + '"/>' +
      '</svg>' +
      '<div class="nye-units" aria-live="off">' +
      '<span class="nye-unit nye-days" data-u="d"><b>0</b><small>jours</small></span><i class="nye-colon nye-days-colon">:</i>' +
      '<span class="nye-unit" data-u="h"><b>00</b><small>heures</small></span><i class="nye-colon">:</i>' +
      '<span class="nye-unit" data-u="m"><b>00</b><small>min</small></span><i class="nye-colon">:</i>' +
      '<span class="nye-unit" data-u="s"><b>00</b><small>sec</small></span>' +
      '</div>' +
      '<div class="nye-big" aria-live="assertive"></div>' +
      '<div class="nye-wave-host" aria-hidden="true"></div>' +
      '</div>' +
      '<p class="nye-sub"></p>' +
      '<div class="nye-greet">' +
      '<p class="nye-greet-top">Bonne année</p>' +
      '<p class="nye-greet-year" aria-label="' + year + '"></p>' +
      '<p class="nye-greet-text">Que cette nouvelle année soit pleine de lumière, de rires et de belles surprises.</p>' +
      '<div class="nye-actions">' +
      '<button class="btn-primary nye-replay" type="button"><span class="btn-label">Rejouer les feux</span><span class="btn-shine" aria-hidden="true"></span></button>' +
      '<button class="btn-ghost nye-end" type="button">Fermer</button>' +
      '</div></div>' +
      '</div>';

    document.body.appendChild(overlay);

    els = {
      ring: Util.$('.nye-ring-fg', overlay),
      dial: Util.$('.nye-dial', overlay),
      big: Util.$('.nye-big', overlay),
      sub: Util.$('.nye-sub', overlay),
      flash: Util.$('.nye-flash', overlay),
      wave: Util.$('.nye-wave-host', overlay),
      voice: Util.$('.nye-voice', overlay),
      year: Util.$('.nye-greet-year', overlay),
      units: {
        d: Util.$('[data-u="d"] b', overlay), h: Util.$('[data-u="h"] b', overlay),
        m: Util.$('[data-u="m"] b', overlay), s: Util.$('[data-u="s"] b', overlay)
      }
    };

    // chiffres de l'année (révélés un par un)
    String(year).split('').forEach(function (ch, i) {
      els.year.appendChild(Util.el('span', { text: ch, style: { '--i': String(i) } }));
    });

    Util.$('.nye-close', overlay).addEventListener('click', function () { close(true); });
    Util.$('.nye-end', overlay).addEventListener('click', function () { close(true); });
    Util.$('.nye-replay', overlay).addEventListener('click', replay);
    els.voice.addEventListener('click', function () {
      setVoice(!voiceOn);
      Util.toast(voiceOn ? 'Voix activée' : 'Voix coupée', 1300);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen) close(true); });
  }

  /* ---------- Affichage : attente ---------- */
  function setUnit(key, value) {
    const node = els.units[key];
    const text = key === 'd' ? String(value) : pad(value);
    if (lastUnits[key] === text) return;
    lastUnits[key] = text;
    node.textContent = text;
    node.classList.remove('flip');
    void node.offsetWidth;
    node.classList.add('flip');
  }

  function subText(rem) {
    const s = Math.ceil(rem / 1000);
    if (s > 86400) return 'La nouvelle année approche à grands pas…';
    if (s > 3600) return 'Minuit approche. Prépare les verres !';
    if (s > FINAL_SECONDS + 40) return 'Plus que quelques minutes avant minuit.';
    if (s > FINAL_SECONDS) return 'La voix commence le décompte dans ' + (s - FINAL_SECONDS) + ' s…';
    return '';
  }

  function renderWait(rem) {
    const total = Math.ceil(rem / 1000);
    const d = Math.floor(total / 86400);
    const h = Math.floor((total % 86400) / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    overlay.classList.toggle('has-days', d > 0);
    setUnit('d', d); setUnit('h', h); setUnit('m', m); setUnit('s', s);
    const f = (rem % 60000) / 60000;
    els.ring.style.strokeDashoffset = String((RING_C * (1 - f)).toFixed(2));
    els.sub.textContent = subText(rem);
  }

  /* ---------- Affichage : 20 dernières secondes ---------- */
  function enterFinal() {
    mode = 'final';
    overlay.classList.add('is-final');
    window.AventAudio.duck(true);
    window.AventBackground.pulse(.8);
    els.sub.textContent = '';
  }

  function hueFor(n) { return Math.round(Util.lerp(6, 44, Util.clamp((n - 1) / (FINAL_SECONDS - 1), 0, 1))); }

  function dialCenter() {
    const r = els.dial.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  function onFinalSecond(n) {
    overlay.style.setProperty('--hue', String(hueFor(n)));

    els.big.textContent = String(n);
    els.big.classList.remove('pop');
    void els.big.offsetWidth;
    els.big.classList.add('pop');

    els.dial.classList.remove('beat');
    void els.dial.offsetWidth;
    els.dial.classList.add('beat');

    const wave = Util.el('i', { class: 'nye-wave' });
    els.wave.appendChild(wave);
    setTimeout(function () { if (wave.parentNode) wave.parentNode.removeChild(wave); }, 1200);

    els.flash.classList.remove('on');
    void els.flash.offsetWidth;
    els.flash.classList.add('on');

    const c = dialCenter();
    window.AventFX.sparkles(c.x, c.y, 8 + (FINAL_SECONDS - n));
    if (n <= 10) window.AventFX.firework(c.x + Util.rand(-110, 110), c.y + Util.rand(-170, -60));
    if (n <= 3) window.AventFX.confetti(c.x, c.y + 40, 34);
    Util.vibrate(n <= 3 ? 60 : 20);

    window.AventAudio.count(n);
    say(WORDS[n] || String(n), { rate: n <= 5 ? 1 : 1.12, pitch: n <= 3 ? 1.12 : 1 });
  }

  function renderFinal(rem) {
    if (mode !== 'final') enterFinal();
    const n = Math.ceil(rem / 1000);
    els.ring.style.strokeDashoffset = String((RING_C * (1 - rem / (FINAL_SECONDS * 1000))).toFixed(2));
    if (n !== lastN) { lastN = n; onFinalSecond(n); }
  }

  /* ---------- Minuit ! ---------- */
  function showGreeting(animate) {
    mode = 'done';
    overlay.classList.remove('is-final');
    overlay.classList.add('is-done');
    overlay.classList.toggle('is-instant', !animate);
    els.big.textContent = '';
    els.ring.style.strokeDashoffset = '0';
  }

  function celebrate() {
    if (celebrated) return;
    celebrated = true;
    showGreeting(true);
    overlay.style.setProperty('--hue', '44');

    els.flash.classList.remove('on');
    void els.flash.offsetWidth;
    els.flash.classList.add('on');

    window.AventAudio.newYear();
    window.AventBackground.pulse(1.4);
    say('Bonne année ' + year + ' !', { rate: .95, pitch: 1.08 });
    Util.vibrate([80, 60, 80, 60, 160]);

    const W = window.innerWidth;
    const H = window.innerHeight;
    [0, 350, 700, 1100, 1700, 2500].forEach(function (ms, i) {
      later(function () { window.AventFX.confetti(i % 2 ? W * .85 : W * .15, H * .92, 70); }, ms);
    });

    later(function () { window.AventFireworks.mini(15, function () { window.AventAudio.duck(false); }); }, 600);
    later(function () { overlay.classList.add('show-actions'); }, 5200);
  }

  function replay() {
    if (window.AventFireworks.isRunning()) return;
    window.AventAudio.duck(true);
    window.AventAudio.newYear();
    window.AventFX.confetti(window.innerWidth * .5, window.innerHeight * .9, 80);
    window.AventFireworks.mini(14, function () { window.AventAudio.duck(false); });
  }

  /* ---------- Boucle ---------- */
  function loop() {
    if (!isOpen) return;
    const rem = remaining();
    if (rem > FINAL_SECONDS * 1000) {
      if (mode !== 'wait') { mode = 'wait'; overlay.classList.remove('is-final', 'is-done'); lastN = -1; }
      renderWait(rem);
    } else if (rem > 0) {
      renderFinal(rem);
    } else if (mode !== 'done') {
      if (!celebrated && lastN !== -1) celebrate();
      else if (!celebrated) { celebrated = true; showGreeting(false); overlay.classList.add('show-actions'); startReplayOnOpen(); }
    }
  }

  function startReplayOnOpen() {
    later(function () { window.AventFireworks.mini(12, null); }, 700);
  }

  /* ---------- Ouverture / fermeture ---------- */
  function open(auto) {
    if (isOpen) return;
    isOpen = true;
    celebrated = false;
    lastN = -1;
    lastUnits = {};
    mode = 'wait';
    overlay.className = 'nye';
    overlay.hidden = false;
    primeVoice();
    window.AventAudio.unlock();
    if (!auto) window.AventAudio.blip(988);
    loop();
    loopTimer = setInterval(loop, 80);
    Util.nextFrame().then(function () { overlay.classList.add('is-visible'); });
    window.AventBackground.pulse(.6);
  }

  function close(byUser) {
    if (!isOpen) return;
    isOpen = false;
    if (byUser && remaining() < (FINAL_SECONDS + 5) * 1000) dismissed = true;
    clearInterval(loopTimer);
    clearLater();
    window.AventAudio.duck(false);
    if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
    if (window.AventFireworks.isRunning()) window.AventFireworks.stop(false);
    overlay.classList.remove('is-visible');
    setTimeout(function () { if (!isOpen) overlay.hidden = true; }, 800);
  }

  /* ---------- Bouton d'accueil ---------- */
  function updateButton() {
    const btn = document.getElementById('btn-countdown');
    const label = document.getElementById('nye-label');
    if (!btn || !label) return;
    const rem = remaining();
    let text;
    if (rem <= 0) text = year + ' !';
    else {
      const s = Math.floor(rem / 1000);
      const d = Math.floor(s / 86400);
      const h = Math.floor((s % 86400) / 3600);
      const m = Math.floor((s % 3600) / 60);
      if (d >= 2) text = year + ' · J-' + d;
      else if (s >= 3600) text = year + ' · ' + (d * 24 + h) + ' h ' + pad(m);
      else if (s >= 60) text = year + ' · ' + m + ' min';
      else text = year + ' · ' + s + ' s';
    }
    if (label.textContent !== text) label.textContent = text;
    btn.classList.toggle('is-soon', rem > 0 && rem < 3600 * 1000);
    btn.setAttribute('aria-label', rem > 0 ? 'Ouvrir le compte à rebours de la nouvelle année (' + text + ')' : 'Voir la célébration de la nouvelle année ' + year);
  }

  function autoCheck() {
    updateButton();
    if (isOpen || autoOpened) return;
    const rem = remaining();
    if (rem > FINAL_SECONDS * 1000 + 800 || rem <= 0) { if (rem > (FINAL_SECONDS + 5) * 1000) dismissed = false; return; }
    if (dismissed || document.hidden) return;
    if (window.AventFireworks.isRunning()) return;
    autoOpened = true;
    open(true);
  }

  const Nye = {
    init() {
      year = window.AventData.CONFIG.year + 1;
      target = new Date(year, 0, 1, 0, 0, 0, 0).getTime();
      try {
        const p = new URLSearchParams(window.location.search).get('countdown');
        if (p !== null && p !== '' && !isNaN(Number(p))) target = Date.now() + Number(p) * 1000;
        const v = window.localStorage.getItem(VOICE_KEY);
        if (v !== null) voiceOn = v === '1';
      } catch (e) { /* ignore */ }

      build();
      setVoice(voiceOn);
      if ('speechSynthesis' in window) {
        loadVoice();
        window.speechSynthesis.addEventListener('voiceschanged', loadVoice);
      }

      const btn = document.getElementById('btn-countdown');
      if (btn) {
        btn.innerHTML = window.Icons.render('nye');
        btn.addEventListener('click', function () { open(false); });
      }
      updateButton();
      labelTimer = setInterval(autoCheck, 500);
    },
    open: function () { open(false); },
    close: function () { close(false); },
    isOpen: function () { return isOpen; },
    remaining: remaining
  };

  window.AventNye = Nye;
})();

;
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
      btn.setAttribute('aria-label', 'Feu d\'artifice disponible du 31 décembre au 2 janvier, dans ' + Util.plural(days, 'jour', 'jours'));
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
    window.AventNye.init();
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
