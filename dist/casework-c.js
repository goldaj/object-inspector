import {account as a,dossier as d} from './casework-a.js';
export const view=(mechanic,title,evidence)=>({mechanic,title,evidence});
const v=view;

// Enquêteur: derive the incident or use of the object from its actual state.
// Multi-view dossiers let the player choose any component first.
export const thirdInvestigations=[
 d('thermos@3','balance','Le thermos du pique-nique',{surface:'thermos fermé sur le plateau',mass:330,refs:[280,330,380],material:'thermos'},
 'L’équilibre est obtenu à 330 g. Le thermos vide pèse 280 g, donc il contient encore 50 g ; Maki est la seule à avoir emporté cette quantité.',[
 a('Jun','Mon thermos vide pèse 280 g ; j’avais terminé ma boisson.','280 g'),
 a('Kaede','J’avais rempli mon thermos de 100 g de thé. Il pèse 280 g à vide.','380 g'),
 a('Maki','Je n’avais versé qu’une petite dernière portion de 50 g dans mon thermos de 280 g.','330 g')]),
 d('radio@3','composite','La réparation du poste',{views:[
 v('mechanism','Sélecteur et antenne',{outcome:'antenne rentrée',condition:'bouton libre',mode:'antenna'}),
 v('timeline','Bons de réparation',{events:[{date:'18 / 05',rank:18,mark:'antenne',note:'liaison déposée'},{date:'06 / 05',rank:6,mark:'bouton',note:'réglage'}]})]},
 'Le bouton a été réglé le 6 mai, puis l’antenne déposée le 18. Elle ne sort plus bien que le sélecteur tourne : Itsuki avait volontairement demandé cette transformation.',[
 a('Kai','J’avais retiré l’antenne avant de faire réparer le bouton.','antenne → bouton','antenne rentrée'),
 a('Aoi','Le bouton était réparé avant l’antenne, que j’avais fait remettre en service.','bouton → antenne','antenne sortie'),
 a('Itsuki','J’ai d’abord fait réparer le bouton ; j’ai ensuite demandé de retirer la liaison de l’antenne.','bouton → antenne','antenne rentrée','bouton libre')]),
 d('cat@3','composite','Le chat restauré',{views:[
 v('layers','Coupe de la patine',{layers:[{name:'ivoire',color:'#e4d7b6'},{name:'apprêt',color:'#c7b995'},{name:'vert jade',color:'#70947a'}],repair:'socle réparé'}),
 v('photo','Photographie du dernier déménagement',{frames:[{place:'Gare',detail:'horloge'},{place:'Jardin',detail:'pin'}],focus:1})]},
 'Le chat ivoire a été repeint en jade après réparation du socle ; le dernier souvenir montre le jardin. Hana avait repeint son chat avant de l’offrir au jardin.',[
 a('Emi','J’avais repeint mon chat ivoire en jade, puis je l’avais photographié à la gare.','ivoire','vert jade','Gare'),
 a('Goro','Mon chat était déjà jade avant la réparation, je l’ai emporté au jardin.','vert jade','émail jade d’origine','Jardin'),
 a('Hana','Avant son arrivée au jardin, j’ai réparé le socle de mon ancien chat ivoire et je l’ai repeint en jade.','ivoire','vert jade','socle réparé','Jardin')]),
 d('trainmodel@3','composite','Le réseau débrayé',{views:[
 v('mechanism','Entraînement des roues',{outcome:'roue arrière',condition:'essieu libre',mode:'gear'}),
 v('pair','Attelage du wagon',{shape:'carré',edge:'double'})]},
 'La roue avant a été débrayée et le raccord est carré à deux ergots. Yui utilise ce raccord pour son wagon et laisse la roue arrière entraîner la locomotive.',[
 a('Mio','Le wagon de mon réseau a deux ergots carrés, et les deux roues motrices sont entraînées.','carré','double','deux roues'),
 a('Toma','J’ai débrayé l’avant mais mon attelage est triangulaire.','roue arrière','triangle'),
 a('Yui','J’ai adapté un raccord carré à deux ergots et débrayé l’avant pour mon wagon lourd.','roue arrière','carré','double')]),
 d('typewriter@3','composite','La lettre à l’envers',{views:[
 v('fragment','Brouillon coincé',{parts:['RENDEZ-','VOUS À ','KAWA']}),
 v('mirror','Envers du papier carbone',{mark:'N.A.'})]},
 'Le brouillon donne Kawa, et le carbone retourné révèle N.A., initiales de Nao Abe. Ni le lieu seul ni les initiales d’un autre message ne suffisent.',[
 a('Riku','J’avais rendez-vous à Kawa ; j’avais signé R.M. le brouillon.','RENDEZ-VOUS À KAWA','R.M.'),
 a('Nao','Nao Abe. Mon invitation à Kawa était encore sous le papier carbone.','RENDEZ-VOUS À KAWA','N.A.'),
 a('Koharu','Koharu Mori. Mon rendez-vous était à Aoba.','RENDEZ-VOUS À AOBA','K.M.')]),
 d('camera@3','composite','Le négatif sans lumière',{views:[
 v('mechanism','Obturateur',{outcome:'obturateur fermé',condition:'levier libre',mode:'shutter'}),
 v('photo','Dernier négatif',{frames:[{place:'Jardin',detail:'pin'},{place:'Voilé',detail:'noir'}],focus:1})]},
 'Le levier fonctionne mais l’obturateur reste fermé et le dernier négatif est noir. Akemi avait déclenché après avoir bloqué l’obturateur pour le transport.',[
 a('Akemi','J’ai oublié que j’avais verrouillé l’obturateur pour le transport et j’ai déclenché.','obturateur fermé','levier libre','noir'),
 a('Daigo','Mon levier ne bougeait plus du tout ; je n’ai pas pu déclencher.','levier bloqué'),
 a('Yuna','Mon dernier négatif était clair ; j’avais réglé l’ouverture au maximum.','obturateur ouvert','clair')]),
 d('grinder@3','composite','La pesée du moulin',{views:[
 v('lid','Trémie et résidus',{contents:'café',mark:'grains'}),
 v('balance','Poids du moulin',{mass:460,refs:[420,460,500],material:'moulin'})]},
 'Les résidus sont du café ; le poids de 460 g indique 40 g de grains au-dessus des 420 g du moulin. Ayame l’avait rempli de cette dose.',[
 a('Ayame','Le moulin pèse 420 g à vide ; j’avais versé 40 g de café juste avant de partir.','café','460 g'),
 a('Saki','J’y avais mis 40 g de sésame, pour un poids de base de 420 g.','sésame','460 g'),
 a('Hibiki','J’avais chargé 80 g de café dans le moulin de 420 g.','café','500 g')]),
 d('bento@3','composite','Le repas à partager',{views:[
 v('lid','Case de gauche',{contents:'sésame',mark:'compartiment gauche'}),
 v('balance','Boîte avec contenu',{mass:360,refs:[260,310,360],material:'bentō'})]},
 'La case gauche contient du sésame et la boîte pèse 360 g, soit 100 g de plus que son poids vide. Nana avait emporté les deux portions.',[
 a('Nana','J’avais rempli le bentō de 260 g avec deux portions de 50 g, et le sésame était à gauche.','sésame','compartiment gauche','360 g'),
 a('Rei','J’avais une seule portion de 50 g avec le sésame à gauche ; ma boîte vide pèse 260 g.','sésame','310 g'),
 a('Sora','J’avais deux portions et le poivre à gauche dans la boîte de 260 g.','poivre','360 g')]),
 d('musicbox@3','composite','Le ressort brisé',{views:[
 v('mechanism','Ressort de remontage',{outcome:'ressort court',condition:'butée atteinte',mode:'spring'}),
 v('audio','Cylindre à picots',{notes:[5,3,1,1]})]},
 'Le trajet du ressort est limité et la mélodie descend, puis répète la note grave. Kenta avait remplacé son ressort par une version courte sans changer son air.',[
 a('Shin','J’ai raccourci le ressort, mais mon air monte de trois notes.','ressort court','1-3-5'),
 a('Mizuki','L’air descend puis répète la dernière note ; je n’ai pas changé le ressort long.','ressort long','5-3-1-1'),
 a('Kenta','J’ai posé un ressort court pour sauver ma boîte ; j’ai gardé l’air descendant qui répète sa dernière note.','ressort court','5-3-1-1')]),
 d('fan@3','composite','Le pli de voyage',{views:[
 v('fold','Papier réparé',{mark:'ginkgo',detail:'bord'}),
 v('trace','Nervure extérieure',{direction:'vers le bord',origin:'coin du papier',detail:'nervure intacte'})]},
 'Le ginkgo se réunit au bord et la déchirure part du coin vers le bord sans briser la nervure : Isao avait accroché le papier, pas cassé la structure.',[
 a('Chika','Mon papier au prunier a été accroché sur un coin.','prunier','coin du papier'),
 a('Fumi','Mon éventail au ginkgo a perdu une nervure au centre.','ginkgo','nervure cassée'),
 a('Isao','Le motif au ginkgo s’est déchiré sur le coin du papier ; les nervures étaient intactes.','ginkgo','coin du papier','nervure intacte')]),
 d('lantern@3','composite','La lanterne de fête',{views:[
 v('light','Projection au mur',{mark:'prunier',detail:'trois pétales'}),
 v('layers','Coupe de l’écran',{layers:[{name:'papier ivoire',color:'#e8dcb7'},{name:'papier rouge',color:'#a85843'}],repair:'écran doublé'})]},
 'Le prunier est projeté par un écran rouge doublé d’ivoire. Aki avait renforcé son écran ancien pour la fête sans changer le motif.',[
 a('Nozomi','J’ai découpé un prunier dans un écran vert neuf.','prunier','papier vert'),
 a('Tsubasa','J’ai doublé l’écran ivoire de rouge, en découpant une étoile.','papier rouge','étoile'),
 a('Aki','Pour la fête, j’ai renforcé mon écran au prunier par un papier rouge sur l’ancien ivoire.','prunier','papier ivoire','papier rouge')]),
 d('clock@3','timeline','Les dates dans le boîtier',{events:[
 {date:'20 / 06',rank:20,mark:'cloche',note:'réglage final'},{date:'02 / 06',rank:2,mark:'aiguille',note:'remplacée'},{date:'09 / 06',rank:9,mark:'ressort',note:'remplacement'}]},
 'L’ordre des interventions est aiguille (2), ressort (9), puis cloche (20), malgré les reçus rangés dans le désordre. Rina a décrit cette succession.',[
 a('Suzu','Le ressort a été remplacé avant l’aiguille et la cloche.','ressort → aiguille → cloche'),
 a('Yoko','J’avais d’abord réglé la cloche, puis le ressort et l’aiguille.','cloche → ressort → aiguille'),
 a('Rina','Après le changement d’aiguille, j’ai fait remplacer le ressort, puis régler la cloche.','aiguille → ressort → cloche')]),
 d('binoculars@3','composite','Le refuge au pin',{views:[
 v('focus','Photographie du refuge',{mark:'pin',detail:'Refuge du Nord'}),
 v('route','Ticket de montée',{stops:['AOBA','HOSHI','MORI']})]},
 'La photographie révèle le Refuge du Nord et le billet finit à Mori après Hoshi. Masao a atteint précisément ce refuge par ce trajet.',[
 a('Hoshi','Je me suis rendu au Refuge du Nord directement depuis Aoba.','Refuge du Nord','AOBA → MORI'),
 a('Eri','J’ai fait le trajet par Hoshi jusqu’à Mori, vers le Refuge du Sud.','Refuge du Sud','AOBA → HOSHI → MORI'),
 a('Masao','Je suis monté au refuge du Nord en passant par Hoshi avant Mori.','Refuge du Nord','AOBA → HOSHI → MORI')]),
 d('compass@3','composite','Le loquet après le choc',{views:[
 v('mechanism','Loquet de transport',{outcome:'loquet bloqué',condition:'aiguille immobile',mode:'gate'}),
 v('trace','Bord métallique',{direction:'gauche',origin:'col du cadran',detail:'sangle intacte'})]},
 'Le loquet ne bouge plus et le choc est situé au col côté gauche ; la sangle a résisté. Mina avait coincé sa boussole contre la porte sans arracher la sangle.',[
 a('Mina','Ma boussole a heurté le chambranle du côté gauche du col. Le loquet s’est coincé, mais la sangle est intacte.','gauche','col du cadran','loquet bloqué'),
 a('Haru','La sangle s’est déchirée et le loquet fonctionne encore.','sangle déchirée','loquet libre'),
 a('Ren','Un choc à droite a bloqué le loquet.','droite','loquet bloqué')]),
 d('violincase@3','timeline','Le registre du luthier',{events:[
 {date:'12 / 07',rank:12,mark:'Hideo',note:'retour du prêt'},
 {date:'02 / 07',rank:2,mark:'Romi',note:'emprunt'},
 {date:'05 / 07',rank:5,mark:'Natsuki',note:'emprunt'}]},
 'Le registre indique deux emprunts et un retour final à Hideo le 12 juillet. Romi et Natsuki reconnaissent l’étui car ils l’avaient emprunté.',[
 a('Romi','J’ai emprunté cet étui au début du mois et je le reconnais. Il ne m’a jamais été donné.','Romi'),
 a('Natsuki','Je l’avais eu quelques jours après Romi, mais je l’avais emprunté.','Natsuki'),
 a('Hideo','Je l’avais prêté à Romi puis Natsuki ; on me l’a rendu.','Romi → Natsuki → Hideo','Hideo')]),
 d('tape@3','composite','La bobine qui ne tourne plus',{views:[
 v('mechanism','Entraînement de la cassette',{outcome:'bobine droite immobile',condition:'gauche entraînée',mode:'spool'}),
 v('route','Ticket de l’enregistrement',{stops:['MORI','AOBA','KAWA']})]},
 'La bobine droite ne tourne plus alors que l’autre est entraînée, et le dernier ticket est Kawa. Nori a constaté cette panne à Kawa.',[
 a('Nori','Arrivé à Kawa, j’ai vu que la bobine droite ne suivait plus la gauche.','bobine droite immobile','KAWA'),
 a('Hina','La bobine droite s’est arrêtée lors de ma dernière escale à Mori.','bobine droite immobile','MORI'),
 a('Keiko','Au dernier arrêt à Kawa, les deux bobines tournaient encore.','deux bobines libres','KAWA')])
];
