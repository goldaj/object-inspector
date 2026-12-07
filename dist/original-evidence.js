export const originalFeatures = {
  cat: [
    { where: 'Au centre de la pièce du chat', options: ['la pièce est percée d’un trou rond', 'la pièce est percée d’un trou carré'] },
    { where: 'À la pointe de la queue, dans le dos', options: ['le bout de la queue remonte vers la tête', 'le bout de la queue retombe vers le socle'] },
    { where: 'Sur les joues du chat', options: ['chaque joue porte deux moustaches', 'chaque joue porte trois moustaches'] },
    { where: 'Sur la fêlure derrière la tête', options: ['la fêlure se divise près de l’agrafe du haut', 'la fêlure se divise près de l’agrafe du bas'] }
  ],
  tape: [
    { where: 'Dans la fenêtre de la cassette, vue de face', options: ['la bobine de gauche contient le plus de bande', 'la bobine de droite contient le plus de bande'] },
    { where: 'À l’extrémité de la pince de ceinture, au dos', options: ['la pince de ceinture se termine par une languette arrondie', 'la pince de ceinture se termine par deux dents séparées'] },
    { where: 'Sur le couvercle des piles, au dos', options: ['les rainures du couvercle des piles sont horizontales', 'les rainures du couvercle des piles sont verticales'] },
    { where: 'Sur la charnière rayée, sous la fenêtre de lecture', options: ['la rayure de la charnière rejoint la tête de vis', 'la rayure de la charnière passe au-dessus de la vis et la dépasse'] }
  ],
  camera: [
    { where: 'Aux attaches de la dragonne, sur les côtés', options: ['la dragonne est attachée du côté du flash', 'la dragonne est attachée du côté du viseur'] },
    { where: 'Dans le petit cadre au dos du boîtier', options: ['le morceau de négatif montre deux vues', 'le morceau de négatif montre trois vues'] },
    { where: 'Sur la pièce de cuir cousue sous le viseur', options: ['deux coutures parallèles tiennent la pièce de cuir', 'deux coutures en croix tiennent la pièce de cuir'] },
    { where: 'Au centre de l’objectif', options: ['l’ouverture du diaphragme a cinq côtés', 'l’ouverture du diaphragme a six côtés'] }
  ],
  clock: [
    { where: 'Entre les deux cloches du réveil', options: ['l’anse est arrondie sur toute sa longueur', 'le sommet de l’anse est plat'] },
    { where: 'Sur la clé de remontage, au dos', options: ['la clé de remontage possède un seul anneau ovale', 'la clé de remontage possède deux anneaux côte à côte'] },
    { where: 'Sur la petite extrémité de la trotteuse', options: ['le contrepoids de la trotteuse est un anneau rond', 'le contrepoids de la trotteuse est un losange ajouré'] },
    { where: 'En bas de la platine arrière', options: ['les cinq fentes d’aération sont parallèles', 'les cinq fentes d’aération s’ouvrent en éventail'] }
  ]
};

// Model-space hit locations for the four expert specimens. The repair branches
// near the top staple on this cat; the scratch bypasses the screw on this player.
export const originalTargets = {
  cat: {
    point: [-.151, 1.627, -.373],
    normal: [-.212, .360, -0.9085460913],
    prompt: 'Touche le point où la fêlure se divise derrière la tête du chat.'
  },
  tape: {
    point: [.150, .568, .447],
    normal: [0, 0, 1],
    prompt: 'Touche la rayure à l’endroit où elle passe près de la vis de la charnière.'
  },
  camera: {
    point: [-.041, .665, .784],
    normal: [0, 0, 1],
    prompt: 'Touche l’ouverture du diaphragme au centre de l’objectif.'
  },
  clock: {
    point: [0, .690, -.410],
    normal: [0, 0, -1],
    prompt: 'Touche le groupe de fentes d’aération sur la platine arrière du réveil.'
  }
};
