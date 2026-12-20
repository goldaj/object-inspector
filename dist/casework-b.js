import {account as a,dossier as d} from './casework-a.js';
// Spécialiste: understand how a mark, repair or operation tells a story.
export const secondInvestigations=[
 d('thermos@2','layers','L’ancien émail',{surface:'coupe de l’émail',layers:[{name:'vert sauge',color:'#708b70'},{name:'apprêt',color:'#c7b995'},{name:'bleu nuit',color:'#394958'}],repair:'éclat repris'},
 'L’émail du fond est vert sauge, recouvert d’un apprêt et de bleu nuit. Kaede avait repeint son thermos vert.',[
 a('Jun','Mon thermos est bleu nuit depuis son achat. Je ne l’ai jamais repeint.','bleu nuit','émaillage usine'),
 a('Kaede','J’avais recouvert mon thermos vert sauge de bleu nuit après un éclat.','vert sauge','bleu nuit'),
 a('Maki','Le mien était orange ; je l’ai fait repeindre en vert sauge.','orange','vert sauge')]),
 d('radio@2','mechanism','Le sélecteur d’antenne',{surface:'sélecteur de la radio',outcome:'antenne rentrée',condition:'bouton libre',mode:'antenna'},
 'Le sélecteur atteint sa butée sans résistance, et l’antenne reste rentrée : la liaison interne a été détachée, comme l’a décrit Aoi.',[
 a('Kai','Mon sélecteur est bloqué et l’antenne ne bouge plus.','antenne rentrée','bouton bloqué'),
 a('Aoi','J’ai détaché la liaison pour utiliser la radio sans déployer l’antenne. Le bouton tourne encore librement.','antenne rentrée','bouton libre'),
 a('Itsuki','Sur la mienne, la commande déploie toujours l’antenne.','antenne sortie','bouton libre')]),
 d('cat@2','trace','La chute du porte-bonheur',{direction:'droite',origin:'coin du socle',detail:'oreille intacte',surface:'base ébréchée'},
 'La marque part du coin du socle, et l’oreille est intacte. Le choc s’est produit sous la base en glissant, comme chez Goro.',[
 a('Emi','Le chat est tombé sur son oreille ; le socle n’avait rien.','oreille','oreille cassée'),
 a('Goro','Je l’ai fait glisser vers la droite contre le coin de ma tablette. Son oreille n’a pas touché le sol.','droite','coin du socle','oreille intacte'),
 a('Hana','Mon chat avait heurté le bord de gauche de la tablette.','gauche','coin du socle')]),
 d('trainmodel@2','mechanism','L’essieu capricieux',{surface:'transmission de la locomotive',outcome:'roue arrière',condition:'essieu libre',mode:'gear'},
 'Seule la roue arrière reçoit encore le mouvement alors que l’essieu reste libre. Mio avait débrayé l’autre roue.',[
 a('Mio','J’ai débrayé la roue avant pour une réparation, sans bloquer l’essieu.','roue arrière','essieu libre'),
 a('Toma','J’ai laissé uniquement la roue avant entraînée.','roue avant','essieu libre'),
 a('Yui','Mon essieu est complètement bloqué.','aucune roue','essieu bloqué')]),
 d('typewriter@2','fragment','Le dernier message',{parts:['RENDEZ-','VOUS À ','MORI'],surface:'papier coincé sous le rouleau'},
 'La marge déchirée reconstitue RENDEZ-VOUS À MORI, le message écrit par Koharu.',[
 a('Riku','J’écrivais un mot pour retrouver mon ami à Aoba.','RENDEZ-VOUS À AOBA'),
 a('Nao','Le mien proposait un rendez-vous à Kawa.','RENDEZ-VOUS À KAWA'),
 a('Koharu','Je tapais une invitation à Mori lorsque le papier s’est déchiré.','RENDEZ-VOUS À MORI')]),
 d('camera@2','focus','Le photogramme rayé',{surface:'photogramme de la pellicule',mark:'pin',detail:'Jardin du Nord'},
 'Quand l’image est nette, on distingue le pin et le Jardin du Nord, où Daigo avait raté sa dernière mise au point.',[
 a('Akemi','Mon image floue représentait un pin, près de la gare du Lac.','pin','Gare du Lac'),
 a('Daigo','J’avais visé le vieux pin du Jardin du Nord.','pin','Jardin du Nord'),
 a('Yuna','J’avais photographié le prunier du Jardin du Nord.','prunier','Jardin du Nord')]),
 d('grinder@2','layers','La manivelle repeinte',{surface:'manivelle, tranche de peinture',layers:[{name:'laiton',color:'#b69554'},{name:'rouille rouge',color:'#a35b43'},{name:'vert mousse',color:'#6a7960'}],repair:'ancienne oxydation'},
 'Sous le vert mousse se trouve l’oxydation rouge du laiton, ce qui correspond à la remise en état racontée par Hibiki.',[
 a('Ayame','Je venais d’acheter une manivelle verte neuve, sans trace ancienne.','acier neuf','vert mousse'),
 a('Saki','J’avais remplacé ma manivelle rouge par une blanche.','rouille rouge','blanc'),
 a('Hibiki','J’ai repeint ma vieille manivelle en laiton oxydé, en vert mousse.','laiton','vert mousse','ancienne oxydation')]),
 d('bento@2','lid','Le repas compartimenté',{contents:'sésame',mark:'compartiment gauche',surface:'boîte à deux cases'},
 'Les petites graines de sésame sont restées dans la case gauche. Sora les avait emportées séparément de son riz.',[
 a('Nana','J’avais placé mes graines de sésame à droite du riz.','sésame','compartiment droit'),
 a('Rei','Je garde les grains de poivre à gauche.','poivre','compartiment gauche'),
 a('Sora','J’avais gardé le sésame dans la case gauche, à part.','sésame','compartiment gauche')]),
 d('musicbox@2','audio','L’air à quatre temps',{notes:[1,3,1,5],surface:'cylindre à quatre notes'},
 'La séquence grave, moyenne, grave, aiguë est celle que Shin avait composée : retour au départ puis saut final.',[
 a('Shin','Mon air monte d’un degré, revient à sa note grave puis finit très haut.','1-3-1-5'),
 a('Mizuki','Le mien descend, revient en haut puis finit très bas.','5-3-5-1'),
 a('Kenta','Le mien monte régulièrement avant de retomber à la fin.','1-3-5-1')]),
 d('fan@2','pair','La pièce de nervure',{shape:'triangle',edge:'simple',surface:'pied de la nervure'},
 'La nervure de remplacement a une embase triangulaire à ergot unique. Fumi possède le raccord correspondant.',[
 a('Chika','Mon raccord de papier est carré avec un ergot.','carré','simple'),
 a('Fumi','J’ai fabriqué une nervure de remplacement avec une seule patte triangulaire.','triangle','simple'),
 a('Isao','Le raccord que j’ai préparé est triangulaire avec deux pattes.','triangle','double')]),
 d('lantern@2','mirror','Le poinçon du réflecteur',{mark:'T.K.',surface:'réflecteur intérieur',decoy:'atelier'},
 'Le poinçon inversé du réflecteur se lit T.K. dans le miroir ; c’est celui de Tsubasa Kato.',[
 a('Nozomi','Nozomi Mori. J’ai signé le réflecteur N.M.','N.M.'),
 a('Tsubasa','Tsubasa Kato. J’avais poinçonné le métal avant de remonter le réflecteur.','T.K.'),
 a('Aki','Aki Sato. Mon poinçon personnel est A.S.','A.S.')]),
 d('clock@2','timeline','Les deux réparations',{events:[{date:'04 / 04',mark:'ressort',note:'atelier Mori'},{date:'19 / 04',mark:'aiguille',note:'atelier Aoba'}],surface:'deux reçus sous le boîtier'},
 'Le reçu du 19 avril pour l’aiguille est postérieur au reçu du ressort, dans l’ordre décrit par Yoko.',[
 a('Suzu','Ma dernière réparation concernait le ressort.','ressort'),
 a('Yoko','J’avais fait remplacer le ressort, puis l’aiguille une quinzaine de jours plus tard.','ressort → aiguille'),
 a('Rina','Mon dernier reçu était pour une réparation de la cloche.','cloche')]),
 d('binoculars@2','route','Le col des observateurs',{stops:['AOBA','HOSHI','MORI'],surface:'carton de randonnée'},
 'Le carton a été composté à Aoba, Hoshi et enfin Mori. Eri a seule suivi cet itinéraire.',[
 a('Hoshi','Je suis passé par Mori puis Hoshi, au départ d’Aoba.','AOBA → MORI → HOSHI'),
 a('Eri','Je suis partie d’Aoba, j’ai traversé Hoshi et fini à Mori.','AOBA → HOSHI → MORI'),
 a('Masao','Je suis allé directement d’Aoba à Mori.','AOBA → MORI')]),
 d('compass@2','fold','La rose de papier',{mark:'étoile',detail:'nord',surface:'rose pliée dans l’étui'},
 'La rose dépliée réunit l’étoile et son repère nord, le croquis personnel de Haru.',[
 a('Mina','Mon petit plan était marqué d’une étoile du côté sud.','étoile','sud'),
 a('Haru','J’avais dessiné une étoile au nord de ma rose pliée.','étoile','nord'),
 a('Ren','J’avais dessiné une lune au nord.','lune','nord')]),
 d('violincase@2','inscription','L’étiquette de l’archet',{mark:'H.K.',surface:'sous le ruban de l’archet',decoy:'luthier'},
 'Le ruban porte H.K. sur son envers : les initiales de Hideo Kato.',[
 a('Romi','Romi Mori. J’avais inscrit R.M. sous le ruban de mon archet.','R.M.'),
 a('Natsuki','Natsuki Abe. J’y avais écrit N.A.','N.A.'),
 a('Hideo','Hideo Kato. J’ai marqué l’envers du ruban de mes initiales.','H.K.')]),
 d('tape@2','photo','La photographie dans l’étui',{frames:[{place:'Jardin',detail:'pin'},{place:'Pont',detail:'rivière'},{place:'Gare',detail:'horloge'}],focus:1},
 'La photographie portant le repère du dernier souvenir est celle du pont et de la rivière, où Hina a enregistré les sons.',[
 a('Nori','J’avais glissé dans l’étui une photo du jardin devant le pin.','Jardin','pin'),
 a('Hina','J’ai pris une photo du pont où j’ai enregistré la rivière.','Pont','rivière'),
 a('Keiko','Mon souvenir dans l’étui était l’horloge de la gare.','Gare','horloge')])
];
