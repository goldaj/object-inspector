export const services = [
  {name:'Premiers départs',time:'08 h 12',end:'Le kiosque ouvre ses volets. Sur ton comptoir, il reste quatre petits carrés de soleil.'},
  {name:'Correspondances',time:'12 h 46',end:'Le train de midi repart. Une voyageuse te fait signe depuis la fenêtre ouverte.'},
  {name:'Dernier train',time:'17 h 38',end:'Le dernier train longe les rizières. Tu retournes la pancarte du guichet et refermes le carnet.'}
];
// Each visual signature occurs exactly once across the three services.
export const campaign = [
  ['cat',1],['tape',0],['clock',1],['camera',0],
  ['camera',1],['clock',0],['cat',2],['tape',2],
  ['tape',1],['cat',0],['camera',2],['clock',2]
];
export const residents = {
  cat:[
    {name:'Minoru',claim:'Ma sœur a peint un épi sur sa pièce, pour l’ouverture de ma boulangerie.',letter:'Tous les matins, je le tourne vers la première fournée. Demain, il aura une brioche en forme de poisson, comme avant.'},
    {name:'Hana',claim:'Il y a une fleur de prunier rose sur sa pièce. J’ai débordé sur un pétale !',letter:'Je l’avais pris pour le montrer à ma grand-mère. Elle a regardé le pétale de travers et m’a dit que c’était celui qu’elle préférait.'},
    {name:'Kai',claim:'Il cache un petit poisson bleu dans son dos. C’est notre blague à tous les deux.',letter:'Je le posais face au bocal. Ma fille a décrété que les poissons aussi avaient le droit de voir le dessin. Depuis, il regarde le mur.'}
  ],
  tape:[
    {name:'Sora',claim:'Au dos, j’ai collé un trèfle vert le jour de ma première audition.',letter:'J’ai gardé la cassette de cette audition. On entend surtout mes chaussures qui grincent. Maintenant, ça me fait sourire.'},
    {name:'Ren',claim:'Tu reconnaîtras le mien à la petite étoile jaune collée au dos.',letter:'Sur la face B, mon grand frère annonce chaque morceau comme à la radio. Il avait dix ans et une cuillère en bois pour micro.'},
    {name:'Emi',claim:'J’ai dessiné deux cœurs roses derrière, un pour chaque face de la cassette.',letter:'On enregistrait les refrains à deux, avec trois secondes de retard sur la radio. On chante encore les premières notes de travers.'}
  ],
  camera:[
    {name:'Yui',claim:'Au dos, un soleil doré marque la pochette de mon étiquette.',letter:'Il me restait une seule photo. J’ai demandé au chef de gare de se mettre devant ses hortensias. Il est parti chercher son plus beau képi.'},
    {name:'Kaede',claim:'Cherche une feuille vert menthe sur la petite étiquette au dos.',letter:'Cet automne, je reprends en photo les mêmes érables qu’au printemps. Mon petit garçon veut savoir s’ils se reconnaissent.'},
    {name:'Aoi',claim:'J’ai peint une petite fleur rose juste sous le viseur.',letter:'Quand je vise, mon père regarde la fleur au lieu de l’objectif. C’est la seule façon de le faire sourire naturellement.'}
  ],
  clock:[
    {name:'Mio',claim:'Mon réveil porte un cœur rouge juste sous le chiffre douze.',letter:'Mon mari avançait ce réveil de cinq minutes pour me laisser le temps du thé. Je l’ai su dès le début. Je ne l’ai jamais remis à l’heure.'},
    {name:'Itsuki',claim:'Une petite étoile bleue brille sous le douze du cadran.',letter:'À cinq heures, je sors mon télescope sur le balcon. Maintenant que j’ai retrouvé mon réveil, j’ai rendez-vous avec Vénus.'},
    {name:'Fumi',claim:'Si tu le retournes, tu verras une marguerite blanche au dos.',letter:'Ma sœur l’avait peinte un jour de pluie. Je viens de l’appeler depuis le quai. Dimanche, on va peindre tout un champ de fleurs.'}
  ]
};
export const directions = {
  cat:['Regarde la pièce que le chat tient devant lui.','Examine le motif de la pièce, à l’avant.','Retourne le chat et observe son dos.'],
  tape:['Retourne le lecteur et examine le capot.','Le signe distinctif se trouve au dos du lecteur.','Regarde la grande surface au dos du lecteur.'],
  camera:['Retourne l’appareil. Regarde le porte-étiquette.','Le porte-étiquette est au dos de l’appareil.','Regarde sous le viseur, à l’avant de l’appareil.'],
  clock:['Regarde le haut du cadran, sous le chiffre douze.','Observe le dessin juste sous le chiffre douze.','Regarde la coque derrière le cadran.']
};
export const icons={cat:'catmark',camera:'camera',tape:'tape',clock:'clock'};
export const names={cat:'Le chat porte-bonheur',tape:'Le baladeur',camera:'Le petit argentique',clock:'Le réveil à cloches'};
export const twoDigits=n=>String(n).padStart(2,'0');
export function shuffle(array) {
  const copy=[...array];
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
}
