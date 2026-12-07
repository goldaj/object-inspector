// The options use the same bit order as the four physical details in each mesh.
export const newObjects = {
  thermos: {
    name: 'La bouteille isotherme', code: 'YU–18',
    owners: [
      {name:'Chiyo', mark:'Yuzu', claim:'J’ai peint un yuzu avec sa feuille sur la face avant.', hint:'Examine le médaillon sous le bouchon.', letter:'Dans mon jardin, le yuzu donne juste assez de fruits pour les bains d’hiver. Ce matin, j’en ai mis une rondelle dans mon thé.'},
      {name:'Toru', mark:'Deux hirondelles', claim:'Deux hirondelles volent sur le devant de ma bouteille.', hint:'Cherche les silhouettes sur le médaillon de devant.', letter:'J’apporte du thé au vieux relieur du passage. Il laisse toujours son vasistas ouvert pour les hirondelles.'},
      {name:'Natsue', mark:'Lune au dos', claim:'Mon fils a dessiné un croissant de lune au dos, sous la sangle.', hint:'Tourne la bouteille vers sa face arrière.', letter:'Nous remplissons la bouteille avant de monter sur le toit. Même les soirs de nuages, nous restons pour le thé.'}
    ],
    features: [
      {where:'Les anneaux en relief autour de la tasse-bouchon.', options:['deux anneaux en relief autour du bouchon','trois anneaux en relief autour du bouchon']},
      {where:'Les courtes sangles de cuir au dos de la bouteille.', options:['une seule sangle verticale au dos','deux sangles verticales au dos']},
      {where:'La forme de la plaque en laiton sur la face avant.', options:['une plaque ovale en laiton sur le devant','une plaque en losange en laiton sur le devant']},
      {where:'La patte en cuir qui tient le bas de la poignée. Regarde ses rivets de face.', options:['un rivet sur l’attache basse de la poignée','deux rivets sur l’attache basse de la poignée']}
    ]
  },
  fan: {
    name:'L’éventail de bambou', code:'SE–24',
    owners:[
      {name:'Koharu',mark:'Soleil corail',claim:'Il y a un grand soleil corail au-dessus des montagnes.',hint:'Regarde le ciel sur la face peinte de l’éventail.',letter:'À l’atelier, ma petite-fille a demandé si le soleil se repliait aussi. On a passé dix minutes à le faire disparaître.'},
      {name:'Riku',mark:'Grue blanche',claim:'Une grue blanche survole les montagnes de mon éventail.',hint:'Observe la partie peinte au-dessus des sommets.',letter:'Quand je dansais, le professeur me faisait suivre la grue des yeux. Mes pieds ont fini par trouver le chemin.'},
      {name:'Ayame',mark:'Fleur de prunier',claim:'Sur le revers de mon éventail, on a peint une grande fleur de prunier rose.',hint:'Retourne l’éventail et regarde le haut du revers.',letter:'Je l’ai ouvert à table pour le montrer à ma sœur. Elle a aussitôt reconnu le prunier de notre ancienne cour.'}
    ],
    features:[
      {where:'Le ou les pompons suspendus sous le pivot de l’éventail.',options:['un seul pompon suspendu sous l’axe','deux pompons suspendus sous l’axe']},
      {where:'Les fines traverses en arc de cercle au revers, sur le papier clair.',options:['deux traverses courbes en bambou au revers','trois traverses courbes en bambou au revers']},
      {where:'La tête métallique du rivet à la base, côté paysage.',options:['un rivet rond au centre de l’axe','un rivet carré au centre de l’axe']},
      {where:'Une bague dorée entoure l’un des deux montants extérieurs à mi-hauteur. Place le paysage face à toi.',options:['une bague dorée sur le montant extérieur gauche, paysage face à soi','une bague dorée sur le montant extérieur droit, paysage face à soi']}
    ]
  },
  bento: {
    name:'La boîte à bentō', code:'MG–02',
    owners:[
      {name:'Maki',mark:'Onigiri',claim:'J’ai fait peindre un onigiri sur le devant de ma boîte.',hint:'Regarde le motif sur la paroi en bois, face à l’encoche.',letter:'Mon fils mange d’abord la feuille d’algue et appelle ce qu’il reste un nuage. J’ai gardé le dessin de son premier nuage.'},
      {name:'Yuta',mark:'Cerises',claim:'Deux cerises pendent sur le devant de ma boîte.',hint:'Observe le motif au centre de la face avant.',letter:'Avec ma sœur, on se partageait les cerises par paires. J’en ai glissé deux dans sa boîte avant de reprendre mon train.'},
      {name:'Setsu',mark:'Feuille d’érable',claim:'Une feuille d’érable rouge décore le dos de mon bentō.',hint:'Tourne la boîte du côté de ses petits fermoirs.',letter:'Mon mari y garde le meilleur morceau de son omelette pour la pause de midi. Il dit que les érables aussi aiment les pique-niques.'}
    ],
    features:[
      {where:'Les grandes bandes de toile qui entourent la boîte, visibles de face.',options:['une seule bande de toile autour de la boîte','deux bandes de toile autour de la boîte']},
      {where:'Les fermoirs en laiton, sur la face opposée à l’encoche d’ouverture.',options:['un seul fermoir en laiton au dos','deux fermoirs en laiton au dos']},
      {where:'Le profil de l’encoche sombre, au milieu du rebord avant du couvercle.',options:['une encoche en demi-lune sous le couvercle','une encoche en V sous le couvercle']},
      {where:'Sur le petit côté droit, compare la couture en croix à la ligne qui sépare les deux étages.',options:['la couture en croix est au-dessus de la jonction des deux étages','la couture en croix est au-dessous de la jonction des deux étages']}
    ]
  },
  compass:{
    name:'La boussole de poche',code:'HS–08',
    owners:[
      {name:'Jun',mark:'Bateau à voile',claim:'Un petit voilier blanc figure au bas de mon cadran.',hint:'Regarde la moitié basse du cadran vert.',letter:'Je la prends pour longer les rizières. Il n’y a plus d’eau dans notre ancien canal, mais nous jouons encore au marin.'},
      {name:'Shino',mark:'Étoile du soir',claim:'Une étoile dorée brille en bas de mon cadran.',hint:'Observe le motif au bas de la rose des vents.',letter:'Mon frère me l’a offerte en promettant un ciel dégagé. Il pleut. Nous avons quand même trouvé le café où nous avions rendez-vous.'},
      {name:'Nao',mark:'Deux montagnes',claim:'Deux sommets verts sont gravés sur le dos de ma boussole.',hint:'Retourne le boîtier pour examiner la plaque arrière.',letter:'Je garde dans mon carnet un dessin de chaque sommet. Pour celui d’aujourd’hui, j’ai surtout dessiné le goûter du refuge.'}
    ],
    features:[
      {where:'La pointe corail de la grande aiguille. Lis sa direction sur le cadran.',options:['la pointe corail de l’aiguille indique le nord-est','la pointe corail de l’aiguille indique le nord-ouest']},
      {where:'Les vis sombres sur la plaque circulaire arrière.',options:['deux vis sur la plaque du dos','trois vis sur la plaque du dos']},
      {where:'Le grand anneau de suspension, au-dessus du cadran.',options:['un anneau de suspension rond','un anneau de suspension rectangulaire']},
      {where:'La petite charnière fixée au bas du boîtier, côté dos. Compte les sections en laiton.',options:['deux sections en laiton dans la charnière du dos','trois sections en laiton dans la charnière du dos']}
    ]
  }
};

// Expert contact points are on the frontmost surface of each fourth detail for d5.
export const newTargets = {
  thermos: {point:[.378,.545,.203],normal:[0,0,1],prompt:'Touche la fixation de la poignée où tu as compté les rivets.'},
  fan: {point:[.773,.723,.087],normal:[0,0,1],prompt:'Touche la bague dorée sur le montant de l’éventail.'},
  bento: {point:[.999,.790,.040],normal:[1,0,0],prompt:'Touche la couture en croix sur le petit côté de la boîte.'},
  compass: {point:[0,.262,-.264],normal:[0,0,-1],prompt:'Touche la charnière en laiton au dos de la boussole.'}
};
