# Calendrier de l'Avent

Site 100 % HTML / CSS / JavaScript, sans dépendance (seule la police Google Fonts est facultative).

## Lancer
Ouvrir `index.html` dans un navigateur (ou publier le dossier tel quel, ex. GitHub Pages).
Placer **logonoel.png** et **favicon.png** à la racine (des versions provisoires sont fournies).

## Tester (paramètres d'URL)
- `?date=2026-12-12`  simule une date
- `?hour=18`          simule l'heure (dégradé du ciel : 8 = matin, 13 = jour, 16, 18, 20, 23 = nuit)
- `?reset=1`          efface cases et cadeaux sauvegardés
- `?santa=1`          fait passer le Père Noël (sinon : le 24 décembre à partir de 17 h)
- Exemple feu d'artifice : `?date=2026-12-31&hour=21`
- Exemple Père Noël : `?date=2026-12-24&hour=20`

## Structure
- css/ : base, home, calendar, modal, tree, icons, extras (guirlande, feu d'artifice)
- js/data.js : les 24 textes + 8 cadeaux du sapin (à personnaliser)
- js/icons-*.js : toutes les icônes SVG animées
- js/background.js : décor canvas + cycle jour/nuit
- js/garland.js, fireworks.js, santa.js (traîneau), audio.js (mélodies synthétisées), house.js, modal.js, tree.js, app.js
