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
