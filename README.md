# Object Inspector — Quai 13 : Objets trouvés

Jeu d'enquête et d'observation 3D cosy pour mobile, situé au guichet des objets trouvés de la gare japonaise fictive d'Aoba. Le joueur inspecte les objets oubliés, écoute ou lit les témoignages courts de voyageurs et identifie leur propriétaire.

## Reprise du projet

**Lire [la passation du 20 décembre 2026](docs/HANDOFF.md) en premier.** La version web en cours est [la préversion GitHub Pages](https://goldaj.github.io/object-inspector/) sur `feat/quai13-three-travelers`. La version privée ci-dessous est historique et distincte.

## Version jouable historique (Site privé)

- [Ouvrir Quai 13, édition 3](https://quai-13-gare-aoba.mellowclover8.chatgpt.site/)
- [Accès direct au niveau 5](https://quai-13-gare-aoba.mellowclover8.chatgpt.site/?edition=3&niveau=5)
- Déploiement historique du 7 décembre 2026 ; accès privé via ChatGPT. Le lien n'est pas une distribution publique autonome.

Cette édition historique a été annoncée avec 16 familles d'objets, 80 dossiers, cinq difficultés, un zoom tactile jusqu'à ×5,5 et une progression sauvegardée. Elle contient encore l'ancienne logique Expert à huit voyageurs ; la nouvelle règle de difficulté (trois voyageurs maximum, texte court) a depuis été implémentée sur la préversion GitHub Pages, pas sur le Site privé.

## Provenance historique de l’édition 3

**Export de l'édition 3 disponible.** Le code, les médias et le livrable reprennent la révision Site `5b66c2922997d4c107809884732ed02610616e65`. La configuration privée d'hébergement n'est pas exportée. L’import initial ne redéployait pas le Site et ne changeait pas les règles du jeu ; le code de la branche active a depuis évolué.

- [Instructions pour les agents](AGENTS.md)
- [Conception du jeu et backlog](docs/game-design.md)
- [Exemples d'énigmes et règles de validation](docs/puzzle-design.md)
- [Traçabilité du livrable et procédure d'import](docs/delivery.md)

## Principes non négociables

Observation et déduction plutôt que lecture ou multiplication de suspects. Une expérience tactile fluide, un objet crédible et riche en détails, un ton chaleureux, aucune horreur. Les cinq niveaux doivent changer la complexité du raisonnement, non la charge de lecture.

Le statut des fonctionnalités est précisé dans le backlog. Ne pas annoncer une modification du jeu publié avant build, tests et déploiement vérifiés.

## Jouer localement

Depuis la racine du dépôt :

```sh
python3 -m http.server 8000 --directory dist
```

Ouvrir http://localhost:8000. Il faut servir les fichiers en HTTP, et non ouvrir `index.html` avec `file://`, car le jeu utilise des modules JavaScript et un service worker.

## Livrable web historique

Pour l’édition historique, télécharger [quai13-edition3-web.zip](releases/quai13-edition3-web.zip) et extraire l’archive. Servir son dossier racine avec `python3 -m http.server 8000`. L’archive peut également être déposée sur un hébergement HTTPS de fichiers statiques. Ce n’est ni un APK ni un paquet natif iOS.

## Vérifier et modifier

- `dist/` : code HTML, CSS et JavaScript lisible et médias ; c’est aussi le dossier jouable.
- `tests/` : tests de logique, de difficulté, de sauvegarde et de gestes.
- `tools/` : outils auxiliaires de création de rendus.

Avec Node.js 22 ou supérieur : `node --test tests/*.mjs`.

## Préversion GitHub Pages — trois voyageurs

La branche `feat/quai13-three-travelers` contient la préversion web à trois voyageurs par objet : [jouer](https://goldaj.github.io/object-inspector/) · [niveau Expert](https://goldaj.github.io/object-inspector/?niveau=5). Les 16 dossiers Expert utilisent des indices visuels à deux preuves. Les voyageurs bénéficient d'illustrations originales de type figurines artisanales, réutilisées par identité à tous les niveaux (atlas WebP, cache hors ligne). Voir [les assets de personnages](docs/portrait-assets.md). Les médias historiques et le déploiement privé restent distincts.

### Campagnes diversifiées (génération 6)

La préversion contient 80 dossiers : 16 Averti, 16 Spécialiste, 16 Enquêteur et 16 Orfèvre réécrits avec des preuves et récits spécifiques ; les 16 Expert de génération 5 sont conservés. Les 22 mécanismes de vue rapprochée peuvent être associés au sein d'une enquête composite (23 types de dossier/vue). La version 6 conserve les anciennes énigmes en cours, les lettres, le carnet et les choix ; seule une nouvelle enquête utilise la nouvelle génération.

Pour tester : `npm test` (18 tests de logique et régression) ; les workflows exécutent aussi `tests/browser-smoke.cjs` et `tests/casework-browser.cjs` aux résolutions 390×844 et 1280×800. Les captures d'audit sont dans les artefacts du workflow Web v4 checks. Les vues rapprochées illustrées sont indépendantes des modèles 3D historiques. Voir [les dossiers et leurs règles](docs/puzzle-design.md).

Le [contrôle facultatif du manifeste et des icônes](PROJECT_TOOLKIT.md) s’exécute hors ligne. Les tests de jeu restent autonomes.
