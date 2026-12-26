# Instructions aux agents — Object Inspector

## Mission
Maintenir et développer le jeu existant **Quai 13 : Objets trouvés**, jeu d'enquête et d'observation 3D cosy pour mobile dans la gare japonaise fictive d'Aoba. Lire d’abord [la passation actuelle](docs/HANDOFF.md), puis README.md, docs/game-design.md, docs/puzzle-design.md et docs/delivery.md avant tout travail. Les décisions de Jason/Goldaj priment. Ne pas remplacer le jeu par un prototype ou une réécriture sans accord. Importer les sources, assets et livrable authentiques dès que l'accès est rétabli. Ne pas présenter une spécification comme une fonctionnalité livrée.

## Exigences impératives
- Pas d'horreur. Direction artistique soignée, objets réalistes et détaillés, assets originaux ou aux droits commerciaux vérifiés. Éviter les primitives grossières.
- Préserver les 16 familles et 80 dossiers de l'édition 3, sous réserve d'inventaire des sources. Cinq difficultés disponibles dès l'accueil. L'ancien Expert de l'édition 2 est la référence minimale du niveau 1.
- Trois voyageurs maximum par dossier, même en Expert. Une ou deux phrases courtes par personne ; pas d'augmentation systématique du volume de lecture, ni du nombre de voyageurs selon le niveau.
- Difficulté = subtilité des indices physiques, relations spatiales et raisonnement indirect. Pas de difficulté par friction, questionnaire, texte supplémentaire, indice pixel-invisible ou chronomètre imposé.
- Tous les témoignages disponibles dès le départ. Inspection libre ; aucune consignation préalable ni ordre imposé. Le joueur choisit lorsqu'il estime avoir trouvé le propriétaire. Pas de liste d'indices révélant où chercher.
- Rotation au doigt, pincement à deux doigts pour zoom/dézoom autour du point touché, déplacement à deux doigts. Pas de bouton de rotation ou de zoom obligatoire. Préserver le zoom ×5,5 et la sauvegarde/carnet.
- Personnages visibles avec prénom, nom si utile, apparence cohérente et préférences exprimées. Couleur, style, motif ou accessoire peuvent servir d'indices, sans stéréotypes démographiques. Nom ou initiales cachés sur l'objet peuvent être le seul discriminant.
- L'Expert doit permettre de déduire une histoire à partir de traces : vis remplacée, soudure inhabituelle, pièce retournée, usure, réparation, etc., parmi de nombreux détails neutres réalistes.
- Chaque dossier a une seule solution justifiable par des preuves réellement accessibles ; pas d'arbitraire.

## Processus
1. Inspecter le dépôt, la branche et les changements existants ; ne pas écraser le travail d'autrui. Dépôt public : ne jamais commiter secrets, jetons, données privées ou assets à licence incertaine.
2. Récupérer et inventorier le code historique avant de modifier l'architecture. Documenter les commandes réellement nécessaires, dépendances, build, assets et licences.
3. Séparer si possible données des énigmes, rendu, interactions et progression, sans réécriture gratuite. Préserver les identifiants de sauvegarde ou migrer avec tests.
4. Pour chaque changement, tester la cohérence des dossiers, la solution unique, la visibilité des preuves, le build, le portrait mobile, les gestes tactiles, les erreurs/restitutions et la reprise de partie. Vérifier la difficulté réelle par essais utilisateurs ; tester sur un téléphone Android physique avant de qualifier le produit de commercialisable.
5. Mettre à jour README et docs, indiquer ce qui est réalisé/à faire et les tests réellement exécutés. Ne jamais prétendre qu'un build est publié sans confirmation.
6. Préserver le site existant. Une release doit référencer un commit et un livrable reproductible. Utiliser main comme branche stable et conserver la branche feat/quai13-three-travelers pour la préversion web active ; ne pas fusionner ni changer de branche de publication sans décision du propriétaire.

## Priorités
P0 : playtest humain des cinq niveaux et essai sur téléphone physique ; corriger les problèmes ou ambiguïtés constatés. P1 : améliorer la profondeur des indices et mécaniques, notamment les interactions 3D si validées. P2 : polish mobile, accessibilité, performances, licences et distribution. Import, limitation à trois voyageurs, portraits et diversification des 64 dossiers sont livrés sur la préversion ; voir la passation pour les preuves et limites.


## Socle commun des agents

Lorsque le référentiel privé du propriétaire est accessible via un accès autorisé ou une installation locale, charger ses instructions et les skills pertinents à une révision approuvée. Les règles locales, autorisations, branches et validations restent prioritaires. Signaler les accès manquants et ne pas publier de contenu privé. Cette intégration ne constitue pas une autorisation de déploiement, d'opération financière ou d'expérimentation.

## Décision produit du 19 décembre — déduction implicite
Le propriétaire rejette les énigmes limitées à des affirmations explicitement vérifiables sur l'objet. Concevoir de véritables enquêtes : apparence des personnages, vêtements, accessoires, habitudes et témoignages courts constituent des indices implicites à rapprocher des traces physiques. Prévoir des hypothèses alternatives plausibles et des contre-indices accessibles ; aucune déduction fondée sur stéréotypes. Les niveaux supérieurs exigent des rapprochements indépendants et une histoire causale, pas davantage de texte. Tester unicité logique et visibilité réelle, puis difficulté auprès de joueurs. Ne pas présenter les exemples de conception comme des énigmes jouables.

## Contrôle facultatif · Contrôler le manifeste et les trois icônes de Quai 13

Lire [le journal](docs/CHATGPT_PROJECT_HISTORY.md) et [le guide de reproduction](PROJECT_TOOLKIT.md). Conserver le témoin local autonome et vérifier la parité avant de modifier la révision du toolkit.
