# Modèles d'énigmes à implémenter
Ces exemples sont des propositions de conception, pas des dossiers déjà livrés. Trois voyageurs maximum, témoignages courts. Les preuves doivent être visibles sur le vrai modèle et permettre une seule solution.

## Expert — réparation du baladeur
- Mina : « J'ai réparé moi-même le mécanisme. »
- Haru : « Le mien n'a jamais été ouvert. »
- Yui : « J'ai seulement changé la dragonne. »

Parmi les empreintes, vis, inscriptions, marques de moulage, grilles et rayures ordinaires, observer une vis de remplacement, une soudure inhabituelle et une patte remontée à l'envers. Convergence : intervention sur le mécanisme, dragonne d'origine. Si la platine est interne, rendre l'accès réellement possible ; aucune preuve invisible. Réponse : Mina.

## Identité cachée — boussole
Aki Mori, Ren Sato, Nao Kato décrivent tous une boussole en laiton avec étui brun. Aucun portrait ou récit n'est discriminant. Au revers de l'anneau, une discrète gravure R.S. se distingue des inscriptions de fabrication. Réponse : Ren Sato. Vérifier que les initiales sont uniques et lisibles au zoom. Variante : gravure partiellement recouverte, mais reconstituable.

## Style et couleur — éventail personnalisé
Nao : « Je brode toujours des fleurs de prunier. » Yui : « Je brode des cerisiers. » Haru : « Je brode des feuilles. » L'éventail porte un motif personnalisé sous une nervure, distinct des motifs imprimés génériques. Le portrait peut montrer un accessoire décoré du même motif. Réponse selon la broderie. Prévoir des motifs reconnaissables sans connaissances botaniques préalables.

## Enquêteur — bentō recousu
Mei : « La sangle s'était déchirée de l'intérieur. » Sora : « Je l'avais recousue sur le dessus. » Rin : « J'ai changé le fermoir. » Examiner les coutures internes, les points de reprise et les fermoirs d'origine. Réponse : Mei. Les réparations alternatives correspondent à de vrais éléments fonctionnels.

## Expert — appareil photo repeint
Yui : « J'ai repeint le mien après une chute. » Aki : « J'ai changé le capot pour un neuf. » Ren : « Je l'ai acheté dans cette couleur. » Éclat révélant une ancienne teinte, peinture débordant légèrement sur une vis, fissure d'impact sous une zone repeinte. Réponse : Yui par convergence, pas par couleur seule.

## Autres mécanismes
- Usure directionnelle d'un anneau de thermos par mousqueton, distincte d'une trace de porte-gobelet ou de housse.
- Asymétrie d'une boucle, orientation d'une vis, relation entre une rayure et une tête de vis.
- Couture reprise de l'intérieur, résidu sous un autocollant, ancienne couche de peinture, petit nœud réparé sur un porte-bonheur.
- Nom sur une tranche ou dessous, initiales dans une gravure, marquage distinguable d'une référence de fabricant.
- Rapprochement entre motif d'un accessoire du personnage et personnalisation de l'objet, confirmé par préférence déclarée ou preuve supplémentaire.

## Validation
Chaque dossier : identifiant stable, niveau 1–5, famille/asset, candidats (max. 3), propriétaire unique, preuve(s), contre-indices, explication, détails neutres. Vérifier que le rendu affiche vraiment chaque preuve accessible sans surlignage ni checklist préalable ; éviter ambiguïtés et biais de position du bon candidat. Longueur des récits comparable entre niveaux. Tester les cinq niveaux sans aide sur mobile ; mesurer difficulté empirique plutôt que supposer qu'un grand nombre de détails suffit.

## Dossiers visuels Expert — branche trois voyageurs

Historique des lots : les états intermédiaires ci-dessous ont été dépassés par les mises à jour successives. Pour l’état actuel vérifié, consulter [la passation](HANDOFF.md).

Les 16 familles Expert disposent désormais de deux échantillons personnels dessinés pour les particularités 7 et 8 du modèle réel. Les 48 personnages (portraits SVG provisoires) racontent brièvement la provenance de leurs pièces : calques, empreintes, gabarits, chutes de matériau ou croquis d'entretien. Le texte ne donne pas les valeurs des preuves. Les quatre niveaux précédents gardent leurs dépositions textuelles.

Audit des trois pilotes :
- **Boussole** : ancien calque inversé entre direction parallèle et oblique ; rétabli depuis la géométrie de `heritage-a.js`. L'anneau est maintenant matérialisé pour que l'axe du col serve de référence.
- **Appareil photo** : anciens pictogrammes repris de la boussole ; remplacés par la semelle avec vis et le plomb circulaire, selon les positions des traits sur le modèle.
- **Éventail** : retour du lacet visible par rapport à la cheville ; reprise triangulaire située dans une silhouette de papier avec axe visible.
- **Logique commune** : auparavant, suivant le tirage, un des deux indices pouvait à lui seul identifier l'objet. La génération 5 fait correspondre exactement un indice à chacun des deux autres voyageurs et les deux au propriétaire ; quatre combinaisons physiques et trois propriétaires possibles. Les positions des fiches sont mélangées. Ce principe s'applique également aux nouveaux dossiers des quatre autres niveaux.
- **Migrations** : sauvegarde version 5 ; les dossiers actifs des versions 3 et 4 conservent leur ancienne génération (même objet, identité, ordre, lettre et avancement). Les nouveaux dossiers utilisent la génération 5. Cache hors ligne renouvelé avec le module des échantillons.

Les 13 autres familles sont traitées avec des dessins propres à leurs traces existantes, sans nouvelle géométrie. Pour la validation, `npm test` comprend des tests d'unicité sur les 80 dossiers, de nécessité indépendante des deux preuves dans chaque Expert (256 graines par famille), des migrations et des gestes. Les deux workflows exécutent désormais toute la suite. Le test Playwright parcourt les 16 Expert sur deux tailles d'écran, tente un mauvais choix puis le bon, vérifie les portraits et échantillons, les lettres, le rechargement et l'absence de débordement horizontal. Les captures des trois pilotes sont publiées comme artefact de contrôle dans le workflow de vérification.

**Limites** : ces tests contrôlent la cohérence du code et non la facilité réelle à repérer les marques en 3D. Le niveau de difficulté, les contrastes et les gestes tactiles demandent encore une revue visuelle des captures, un essai sur téléphone physique et des joueurs témoins. Les portraits restent des SVG temporaires ; aucune image finale de personnage n'a été créée.

**Mise à jour des portraits (20 décembre 2026)** : les 48 portraits provisoires du niveau Expert sont remplacés par des illustrations originales générées en style figurine artisanale ; Ban reçoit également son portrait pour couvrir les cinq niveaux. Les échantillons SVG déterministes demeurent distincts des portraits. Voir [inventaire des portraits](portrait-assets.md).

## Diversification — lot 1 (Averti)

16 dossiers Averti réécrits, 14 mécaniques de vue rapprochée dédiées : signatures, motif, emboîtement, cadran radio, capot, négatifs, mélodie, pli, éclairage, sonnerie, mise au point, reflet, fragments et trajet. L'objet 3D d'origine reste manipulable ; les vues rapprochées représentent en illustration vectorielle les pièces, intérieurs et documents associés. Les contrôles sont facultatifs, les trois récits et choix sont immédiatement accessibles. Les 16 Expert ne changent pas. Génération 6 pour les nouveaux dossiers effectivement disponibles, anciennes générations conservées pour les parties en cours. Les manipulations sont mémorisées. Les 16 dossiers ont un récit et une preuve écrits spécifiquement, pas une permutation de deux indices. Les niveaux 2–4 attendent les lots suivants.

## Diversification — lot 2 (Spécialiste)

16 dossiers supplémentaires : émail stratifié, transmissions et antenne manipulées, chute, papier coincé, photogramme, oxydation, compartiments, phrase musicale, attelage, reflet, historique de réparations, trajet, pli, étiquette et photographie. Les candidats décrivent des situations distinctes ; la preuve est déduite des valeurs effectivement dessinées ou manipulées. Les vues rapprochées restent des illustrations schématiques, pas des pièces 3D démontables. Ajout du support des dossiers composites et de la balance pour les prochains lots, sans activer de dossier incomplet.

## Diversification — lot 3 (Enquêteur)

16 dossiers composites : deux ou trois vues complémentaires par objet, avec onglets permettant de consulter librement les indices. Les récits demandent notamment de relier itinéraire et photographie, traces et réparation, historique et mécanisme, poids et matériau. Les dossiers ne nécessitent aucune validation préalable des indices pour restituer l'objet.

## Diversification — lot 4 (Orfèvre)

16 dossiers supplémentaires : chaîne de réparations, transferts de propriété (don, prêt, retour), inversion de la photographie dans un miroir, pesée croisée et boîte à trois molettes indépendantes. Les molettes s’ouvrent uniquement lorsque chacune correspond au nombre de points gravés ; toutes les combinaisons incorrectes masquent le contenu. La photographie et le registre utilisent des règles déterministes (vraie orientation et chronologie triée). Les 80 dossiers sont maintenant répartis en quatre campagnes de 16 dossiers spécifiques de génération 6, plus les 16 Expert de génération 5 préservés. Les tests contrôlent notamment les 27 combinaisons, les prêts et dons hors ordre, l’inversion photographique et les 80 propriétaires. Les tests navigateur visitent tous les dossiers des quatre nouvelles campagnes et les Expert aux deux résolutions. Les nouveaux graphismes sont des vues SVG propres aux indices, en complément des anciens objets 3D ; ils ne changent pas les maillages. Le classement en difficulté reste à confirmer par des joueurs humains.
