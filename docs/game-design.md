# Conception produit — Quai 13
Conception initiale : 7 décembre 2026. Statut actualisé le 20 décembre 2026 ; voir [la passation](HANDOFF.md).

## Vision et historique
Guichet des objets trouvés d'une petite gare japonaise. Le joueur manipule de beaux objets en 3D, confronte les détails observés à de courts récits et restitue chaque objet à son propriétaire. Ambiance cosy, histoires humaines, sessions courtes, aucune horreur.
- Édition 1 publiée : 12 enquêtes, trois services, modèles 3D originaux, ambiance douce, carnet sauvegardé.
- Édition 2 : 8 familles, 56 dossiers, cinq difficultés. La consignation avant lecture des témoignages a été rejetée.
- Édition 3 publiée : 16 familles, 80 dossiers, 112 nouveaux détails annoncés. L'ancien Expert devient le niveau 1. Zoom ×5,5 et gestes tactiles. Relevé préalable et bouton de rotation supprimés. Les huit voyageurs du niveau 5 sont ensuite rejetés.
- Décisions ultérieures approuvées : trois voyageurs maximum, témoignages courts, complexité visuelle et déductive uniquement. Personnages visibles, couleur/style, noms/initiales cachés. Ces décisions sont implémentées sur la préversion web active ; la difficulté empirique reste à valider.

## Boucle
Choisir un niveau ; voir l'objet et les voyageurs dès le début ; lire les courts témoignages et inspecter librement toutes les faces ; identifier le propriétaire ; recevoir un retour explicatif et une courte histoire ; sauvegarder la progression. Ne pas imposer de collecte préalable, d'ordre d'inspection ni de questionnaire. Préserver rotation au doigt, pincement et pan à deux doigts, carnet, sauvegarde et accès immédiat à tous les niveaux.

## Difficulté
| Niveau | Mécanisme |
| --- | --- |
| 1 | Petits détails distinctifs, au moins du calibre de l'ancien Expert v2 |
| 2 | Comparaison de motifs ou micro-détails presque identiques |
| 3 | Position, orientation, asymétrie, inscription dissimulée |
| 4 | Traces d'usure, réparations, relations et incohérences entre éléments |
| 5 | Déduction d'une histoire à partir de plusieurs indices indirects, individuellement insuffisants, parmi de nombreux détails réalistes |

Trois candidats maximum à chaque niveau, une ou deux phrases brèves chacun. Aucun accroissement systématique du texte. Pas de difficulté par multiplication de personnages. Les noms/initiales peuvent constituer l'unique preuve d'un dossier ; à haut niveau, rendre la recherche ou l'interprétation de la preuve plus subtile sans la rendre illisible.

## Personnages
Afficher un portrait cohérent avec la direction artistique et le prénom (nom complet lorsque nécessaire). Préférences déclarées de couleur ou de style, motifs, accessoires et personnalisation peuvent servir de pistes. Éviter stéréotypes ou conclusions arbitraires fondées sur le genre/l'âge. Une préférence seule n'établit pas toujours la propriété ; ajouter une règle de customisation ou un autre indice si nécessaire. Certains dossiers ont trois profils et témoignages volontairement non discriminants : seul un nom/initiales inscrit sur l'objet permet de trancher.

## Objets
Préserver les 16 familles existantes ; vérifier l'inventaire dans le source. Familles citées dans l'historique : baladeur, appareil photo, réveil, porte-bonheur, thermos, éventail bambou, bentō, boussole ; les huit autres ne sont pas établies dans cette session. Multiplier les éléments fonctionnels/décoratifs, assemblages, vis, patine, textures, coutures, gravures, défauts et traces d'usage, sur toutes les faces. Les nouveaux objets doivent être particulièrement riches, avec de nombreux détails non discriminants. Pas de marque commerciale nécessaire.

## Backlog
| ID | Priorité | Statut | Critère d'acceptation |
| --- | --- | --- | --- |
| OI-001 | P0 | Fait : édition 3 importée | Sources, médias et tests issus de la révision Site ; livrable web vérifié. |
| OI-002 | P0 | Fait sur préversion | Max. 3 voyageurs et témoignages courts à tous les niveaux ; adapter toutes les données et le layout. |
| OI-003 | P0 | Partiel : campagnes diversifiées, playtest requis | Recalibrer réellement les niveaux 1–5 selon l'échelle ci-dessus. |
| OI-004 | P0 | Automatisé : réussi ; téléphone physique à vérifier | Préserver inspection libre, gestes, témoignages immédiats, carnet et reprise ; aucun relevé préalable. |
| OI-005 | P1 | Partiel : vues SVG et indices Expert, articulation 3D à envisager | Enrichir les objets de micro-détails cohérents, réparations, traces, distracteurs naturels et indices indirects. |
| OI-006 | P1 | Portraits et dossiers livrés, profondeur à évaluer | Portraits et identité des voyageurs ; dossiers fondés sur couleur/style/préférences exprimées. |
| OI-007 | P1 | Dossiers à inscription et reflet livrés | Dossiers à identité cachée : nom/initiales inscrits, témoins sinon indiscernables. |
| OI-008 | P1 | Unicité et rendu automatisés réussis ; visibilité humaine à vérifier | Vérifier unicité de solution, visibilité des preuves, lisibilité au zoom et cohérence des témoignages pour tous les dossiers. |
| OI-009 | P1 | À faire | Équilibrer selon les essais : taux de réussite au premier essai, temps médian, causes d'erreur ; ajuster les indices, pas le texte. |
| OI-010 | P2 | À faire | Polish mobile, accessibilité et performance sur appareils physiques. |
| OI-011 | P2 | À faire | Build reproductible, inventaire de licences et préparation distribution commerciale. |
