# Passation — Quai 13
Mise à jour : 20 décembre 2026.

## Reprendre ici

- Dépôt : `goldaj/object-inspector` ; branche de développement et prévisualisation : `feat/quai13-three-travelers`. Ne pas travailler sur `main` ni modifier le Site privé sans décision du propriétaire. Vérifier la tête de branche avant chaque modification.
- Version jouable : https://goldaj.github.io/object-inspector/ (web uniquement, pas d'APK).
- Dernier commit **fonctionnel publié vérifié** : `04c60507060b98996df8fa84a4053401bac790f4`. Une tête ultérieure peut ne changer que la documentation ; consulter les workflows associés avant d'annoncer un nouveau déploiement.
- Lire `AGENTS.md`, `README.md`, [conception](game-design.md), [énigmes](puzzle-design.md), [assets](portrait-assets.md) et [livraison](delivery.md). Le socle privé agent-toolkit est à charger uniquement si accessible et autorisé.

## État livré

| Niveau | Dossiers | Génération des nouvelles parties | Commit du lot |
| --- | ---: | ---: | --- |
| Averti (1) | 16 | 6 | `1f5928aee6903351894f51b880e3becb22f97b8c` |
| Spécialiste (2) | 16 | 6 | `6f8cebfe095a79b1047686da325d4e54526aeba3` |
| Enquêteur (3) | 16 | 6 | `7f36f1cd5e80c48910416c7a57175fa0d4f912da` |
| Orfèvre (4) | 16 | 6 | `04c60507060b98996df8fa84a4053401bac790f4` |
| Expert (5) | 16 préservés | 5 | `065691e325ef706b8b65f836e09cf606d1d91137` (portraits) |

64 dossiers spécifiques et 16 Expert historiques, trois voyageurs maximum, 22 mécaniques de base et combinaison composite. Les dossiers des niveaux 1–4 ont des récits, preuves et solutions fixes propres à chacun ; l'ordre des trois voyageurs est mélangé. Les 16 familles 3D sont préservées. Les vues rapprochées sont des illustrations SVG originales, **pas** des pièces 3D physiquement articulées : ne pas confondre les deux. Les 48 portraits en atlas WebP et celui de Ban restent associés aux identités. L'inspection est libre avant choix ; aucune collecte ordonnée obligatoire.

## Carte du code

| Fichier | Responsabilité |
| --- | --- |
| `dist/desk.js` | Catalogue, cinq niveaux, decks, `makeFile`, `newRound`, choix génération 5/6. |
| `dist/casework-a.js` à `casework-d.js` | Données des 16 dossiers spécifiques de chaque niveau 1–4, identifiants famille@niveau, preuves, récits et explications. |
| `dist/casework.js` | Registre des dossiers, `evidenceFacts`, unicité via `fitsAccount` / `solveInvestigation`, ordre des fiches, états d'inspection. |
| `dist/casework-view.js` | Dessins, commandes, molettes, onglets composites, observations, notes audio, stockage via callback. |
| `dist/edition3.js`, `style.css` | Boucle de jeu, fiches, rendu de l'interface et intégration des vues ; choix direct et restitution. |
| `dist/mysteries.js`, `heritage-a.js`, `heritage-b.js` | Échantillons et détails de l'Expert ; préserver son contrat et les médias. |
| `dist/portraits.js`, `dist/portraits/` | Correspondance identité → case de l'atlas (quatre feuilles, Ban séparé). |
| `dist/inspection.js`, `render.js`, `objects.js` et modules d'objets | Maniement tactile et rendu des objets ; vérifier aussi les imports avant changement. |
| `dist/save3.js`, `dist/sw.js` | Migrations et cache hors ligne ; ne pas effacer l'ancien stockage. |

La clé localStorage reste `aoba.quai13.v3`, format version 6. Les sauvegardes versions 3–5 gardent leur génération, graine, choix, lettres et avancement ; les nouveaux dossiers 1–4 utilisent la génération 6 et persistent `round.inspection`. Un ancien dossier en cours peut donc ne pas afficher la nouvelle mécanique. Pour tester une nouvelle enquête, démarrer une partie fraîche dans un profil de test isolé, sans supprimer les sauvegardes d'un joueur. Cache actif : `quai13-guichet-06d` ; mettre à jour le nom et la liste des modules/assets lors d'une évolution jouable.

## Reproduire et vérifier

Node.js 22 et Python 3 ; aucun build nécessaire. Le code livré est directement dans `dist/`.

```sh
npm test
find dist -name '*.js' -exec node --experimental-default-type=module --check {} \;
npm install --no-save playwright@1.56.1
npx playwright install --with-deps chromium
python3 -m http.server 8000 --directory dist
```

Dans un autre terminal pendant que le serveur tourne :

```sh
SCREENSHOT_DIR=audit-screens node tests/browser-smoke.cjs
SCREENSHOT_DIR=audit-screens node tests/casework-browser.cjs
```

18 tests Node réussis sur le dernier commit fonctionnel ; 16 Expert et 64 nouveaux dossiers parcourus sur deux tailles d'écran (390×844 et 1280×800) avec mauvais puis bon choix, rechargement, portraits, graphiques et absence de débordement horizontal. Les tests Node couvrent notamment unicité, ordre mélangé, migration, gestes, 27 combinaisons des molettes et règles de chronologie/inversion. Les workflows de contrôle et publication refont ces tests sur chaque push à la branche de prévisualisation.

- [Vérification finale](https://github.com/goldaj/object-inspector/actions/runs/50607431927) : succès ; artefacts `quai13-audit-expert-portraits` et `quai13-web-preview`.
- [Déploiement final](https://github.com/goldaj/object-inspector/actions/runs/50607431912) : succès.
- [Lots 1](https://github.com/goldaj/object-inspector/actions/runs/50606272002), [2](https://github.com/goldaj/object-inspector/actions/runs/50606644918), [3](https://github.com/goldaj/object-inspector/actions/runs/50607125396) : déploiements réussis.
- Les captures d'audit sont des échantillons, pas une validation visuelle humaine exhaustive. Les tests automatisés contrôlent le code, pas la difficulté réellement ressentie.

## Prochain travail (ordre recommandé)

1. **Playtest humain et téléphone physique** : faire jouer des personnes non informées des solutions, noter réussite au premier essai, temps médian, causes d'erreur, agrément, contraste, lisibilité, audio, gestes. Couvrir les cinq niveaux, avec priorité aux dossiers composites et molettes. Ne pas déclarer la difficulté commerciale validée avant ces essais.
2. Corriger les dossiers trop directs, ambigus ou trop faciles ; vérifier que les deux ou trois preuves sont réellement nécessaires quand la difficulté le demande et que l'illustration communique un indice compréhensible sans exposer la réponse. Préserver les données de l'Expert sauf décision explicite.
3. Développer de nouveaux objets 3D et interactions articulées si le propriétaire le souhaite ; les 64 dossiers ont diversifié les mécaniques des familles existantes, pas ajouté de familles 3D. Ne pas remplacer les dessins précis par de simples illustrations décoratives.
4. Polish tactile, accessibilité et performance sur appareils réels ; revoir les contrastes et les commandes des vues composites. Inventorier les licences et coûts, préparer la distribution web et la stratégie de merge vers la branche stable avec le propriétaire.

Pour chaque lot : contrôler la branche, modifier les dossiers et vues concernés, renouveler le cache au besoin, exécuter les tests, documenter le changement et les limites, pousser proprement, vérifier le workflow et le déploiement avant de les annoncer. Mettre à jour cette passation avec le commit fonctionnel et les preuves de validation.

## 26 décembre 2026 — contrôle PWA

Lire le [journal partiel](CHATGPT_PROJECT_HISTORY.md) puis le [guide](../PROJECT_TOOLKIT.md). L’outillage est extérieur à dist. Vérifier les deux workflows du SHA fusionné sur la branche de prévisualisation avant de confirmer l’état de Pages. Le site privé reste séparé.
