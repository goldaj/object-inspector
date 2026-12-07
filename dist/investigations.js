// Values are shared by the live meshes, inspection ledger and rendered turntables.
const specimens = {
  cat:     [9,  2, 14, 5],
  tape:    [4, 13,  3, 10],
  camera:  [14, 5,  8, 3],
  clock:   [3, 12,  5, 10],
  thermos: [11, 6,  8, 1],
  fan:     [6,  9,  3, 12],
  bento:   [12, 3, 10, 7],
  compass: [1, 14,  4, 11]
};
export const kinds=Object.keys(specimens);
export function caseBits(kind,level) {
  const value=specimens[kind]?.[level-2];
  if(!Number.isInteger(value))throw new Error('Spécimen inconnu');
  return [0,1,2,3].map(index=>(value>>index)&1);
}
export const levels=[
  {name:'Tutoriel',short:'Un signe distinctif',description:'Un dessin ou une marque suffit à reconnaître chaque objet.'},
  {name:'Attentif',short:'Un détail à départager',description:'Le guichet a déjà relevé un détail. Vérifie le second sur l’objet pour départager les voyageurs.'},
  {name:'Observateur',short:'Deux détails à croiser',description:'Quatre témoignages se ressemblent. Recoupe deux détails de fabrication en faisant tourner l’objet.'},
  {name:'Spécialiste',short:'Trois observations',description:'Consigne trois détails avant de lire les dépositions. Une erreur dans le relevé suffit à rouvrir le dossier.'},
  {name:'Expert',short:'Quatre observations',description:'Consigne quatre détails, identifie le propriétaire, puis pointe la preuve décisive sur l’objet.'}
];
