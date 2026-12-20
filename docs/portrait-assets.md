# Portraits illustrés — Quai 13
Direction artistique : figurines artisanales stylisées, matière mate et textures de tissu/bois, éclairage doré, verts de la gare et tons naturels. Les personnages fictifs et originaux ont été générés spécifiquement pour le jeu avec l'outil de création d'images de ChatGPT, le 20 décembre 2026 ; aucun asset tiers ni portrait de personne réelle n'a été importé. Les images représentatives du dépôt (couverture et décor) ont servi de référence visuelle de direction artistique, sans être incorporées dans les planches.

## Inventaire de production
Les quatre atlas de 1200 × 900 pixels comprennent chacun 12 portraits carrés de 300 × 300 pixels (4 colonnes × 3 lignes, sans gouttière). L'ordre dans chaque ligne est de gauche à droite. Les images PNG générées (1448 × 1086) ont été réencodées en WebP pour limiter le coût réseau ; Ban est une illustration indépendante de 360 × 360 pixels.

| Asset | Ligne 1 | Ligne 2 | Ligne 3 |
|---|---|---|---|
| travelers-01.webp | Mina, Haru, Ren, Akemi | Daigo, Yuna, Chika, Fumi | Isao, Emi, Goro, Hana |
| travelers-02.webp | Jun, Kaede, Maki, Nana | Rei, Sora, Nori, Hina | Keiko, Suzu, Yoko, Rina |
| travelers-03.webp | Kai, Aoi, Itsuki, Mio | Toma, Yui, Riku, Nao | Koharu, Shin, Mizuki, Kenta |
| travelers-04.webp | Ayame, Saki, Hibiki, Nozomi | Tsubasa, Aki, Hoshi, Eri | Masao, Romi, Natsuki, Hideo |
| ban.webp | Ban | — | — |

`dist/portraits.js` est la seule source du positionnement des images par identité. Le découpage est réalisé à l'affichage, sans dépendance de rendu ni modification des sauvegardes. Une image par atlas suffit à servir douze portraits, et le module et les cinq fichiers sont précachés lors de l'installation du service worker. Un personnage conserve son apparence quel que soit le niveau, la position du candidat ou le propriétaire tiré. Les dessins SVG des échantillons de réparation restent intentionnellement séparés : ils représentent les deux valeurs exactes de la géométrie des indices, pas des approximations génératives. L'ancien SVG de portrait ne sert plus que de secours pour une éventuelle identité inconnue.

## Validation
`npm test` contrôle les 49 identités, la présence de portraits dans les 80 dossiers sur 128 graines, les formats, le budget de 1,5 Mo et le cache hors ligne. Le test Playwright vérifie les images effectivement chargées, les noms associés et le recadrage carré sur écran 390 px et 1280 px pour chaque dossier Expert. Le contrôle CI produit une capture bureau de chaque énigme Expert et trois captures mobiles (boussole, appareil photo, éventail). Les profils, signatures, indices, objets, progression et lettres ne sont pas modifiés par cet ajout.
