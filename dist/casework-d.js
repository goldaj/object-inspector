import {account as a,dossier as d} from './casework-a.js';
import {view as v} from './casework-c.js';

// Orfèvre: reconstruct a transfer, an event sequence or a causal chain.
// Competing stories can share multiple genuine facts.
export const fourthInvestigations=[
 d('thermos@4','composite','Les deux vies du thermos',{views:[
 v('layers','Émail de la paroi',{layers:[{name:'bleu nuit',color:'#536c7c'},{name:'apprêt',color:'#b8b195'},{name:'vert jade',color:'#70947a'}],repair:'fond repris'}),
 v('balance','Pesée du thermos',{mass:390,refs:[310,350,390,430],material:'thermos'}),
 v('timeline','Carnet de travaux',{events:[{date:'19 / 04',rank:19,mark:'émail',note:'peinture'},{date:'04 / 04',rank:4,mark:'fond',note:'réparation'}]})]},
 'Il pesait 310 g à vide et contient encore 80 g. Le fond a été repris avant la peinture jade sur l’ancien bleu : Kaede décrit ces trois faits.',[
 a('Jun','Mon thermos bleu de 310 g a été repeint en jade puis réparé au fond. Il contient encore 80 g.','bleu nuit','vert jade','390 g','émail → fond'),
 a('Kaede','J’ai fait reprendre le fond de mon thermos bleu avant de le repeindre en vert jade. Il pèse 310 g à vide et il reste 80 g de thé.','bleu nuit','vert jade','390 g','fond → émail'),
 a('Maki','J’ai réparé le fond avant la peinture verte de mon ancien thermos bleu ; j’avais laissé 40 g de thé dans ses 310 g.','bleu nuit','vert jade','350 g','fond → émail')]),
 d('radio@4','custody','À qui appartient le poste ?',{
 initial:'Kai',events:[{date:'22 / 05',rank:22,from:'Aoi',to:'Itsuki',action:'prêt'},{date:'03 / 05',rank:3,from:'Kai',to:'Aoi',action:'don'},{date:'15 / 05',rank:15,from:'Aoi',to:'Kai',action:'prêt'},{date:'19 / 05',rank:19,from:'Kai',to:'Aoi',action:'retour'}]},
 'Le don du 3 mai transfère la propriété à Aoi ; les prêts et retours suivants ne la changent pas. Itsuki était seulement le dernier emprunteur.',[
 a('Kai','Ce poste venait de chez moi ; je l’ai de nouveau utilisé le 15 mai.','propriétaire:Kai'),
 a('Aoi','Je l’ai reçu définitivement en mai. Ensuite nous nous le sommes prêté.','propriétaire:Aoi'),
 a('Itsuki','La dernière personne à avoir reçu ce poste, c’était moi.','propriétaire:Itsuki')]),
 d('cat@4','composite','La figurine échangée',{views:[
 v('layers','Patine sous le socle',{layers:[{name:'ivoire',color:'#e4d7b6'},{name:'vert jade',color:'#70947a'}],repair:'socle réparé'}),
 v('custody','Carnet des cadeaux',{initial:'Emi',events:[{date:'18 / 08',rank:18,from:'Hana',to:'Goro',action:'prêt'},{date:'04 / 08',rank:4,from:'Emi',to:'Hana',action:'don'},{date:'08 / 08',rank:8,from:'Hana',to:'Emi',action:'prêt'},{date:'12 / 08',rank:12,from:'Emi',to:'Hana',action:'retour'}]})]},
 'La figurine ivoire repeinte en jade a été donnée à Hana le 4. Les deux prêts ultérieurs ne changent pas sa propriétaire.',[
 a('Emi','C’était ma figurine ivoire ; j’ai réparé le socle et je l’ai repeinte en jade. Je l’ai encore eue le 8.','ivoire','vert jade','propriétaire:Emi'),
 a('Goro','Je reconnais la peinture jade et le socle réparé. Je l’ai emportée le 18.','vert jade','socle réparé','propriétaire:Goro'),
 a('Hana','On m’a offert la figurine ivoire restaurée en jade ; je l’ai ensuite prêtée deux fois.','ivoire','vert jade','propriétaire:Hana')]),
 d('trainmodel@4','composite','Le wagon de démonstration',{views:[
 v('mechanism','Transmission',{mode:'gear',outcome:'roue avant',condition:'essieu libre'}),
 v('pair','Emboîtement',{shape:'triangle',edge:'double'}),
 v('balance','Pièce de démonstration',{mass:175,refs:[150,175,200],material:'wagon'})]},
 'La transmission avant seule et l’attelage triangulaire à deux ergots correspondent au wagon de 175 g de Toma.',[
 a('Mio','J’utilise une transmission avant et un raccord triangulaire double ; ma pièce pèse 150 g.','roue avant','triangle','double','150 g'),
 a('Toma','Ma pièce de démonstration de 175 g a deux ergots sur son raccord triangulaire ; seul l’avant est entraîné.','roue avant','triangle','double','175 g'),
 a('Yui','Mon wagon de 175 g a le raccord triangulaire double, mais c’est l’arrière qui entraîne le train.','roue arrière','triangle','double','175 g')]),
 d('typewriter@4','composite','La lettre et sa copie',{views:[
 v('fragment','Copie déchirée',{parts:['RETOUR',' À ','MORI']}),
 v('mirror','Empreinte inversée',{mark:'K.M.'}),
 v('timeline','Carnet des courriers',{events:[{date:'19 / 11',rank:19,mark:'copie',note:'papier carbone'},{date:'03 / 11',rank:3,mark:'original',note:'courrier préparé'}]})]},
 'La copie Mori porte K.M. et date d’après l’original. Koharu décrit exactement cette copie.',[
 a('Riku','J’ai préparé l’original puis une copie « RETOUR À MORI », que j’ai signée R.M.','RETOUR À MORI','R.M.','original → copie'),
 a('Nao','La copie de K.M. indiquait Mori, et j’en ai ensuite tapé l’original.','RETOUR À MORI','K.M.','copie → original'),
 a('Koharu','Koharu Mori. J’ai tapé l’original de « RETOUR À MORI » puis signé sa copie K.M.','RETOUR À MORI','K.M.','original → copie')]),
 d('camera@4','composite','Le cliché dans la glace',{views:[
 v('reflection','Photo de l’entrée',{reflected:true,side:'gauche',detail:'pin'}),
 v('photo','Négatifs du voyage',{frames:[{place:'Pont',detail:'pin'},{place:'Gare',detail:'horloge'},{place:'Jardin',detail:'pin'}],focus:2})]},
 'Le pin visible à gauche dans la glace se trouvait à droite en réalité. Le dernier négatif est au jardin ; Yuna seule reconnaît les deux.',[
 a('Akemi','Mon dernier négatif est celui du jardin ; le pin se trouvait à gauche de l’entrée, en regardant la porte.','Jardin','gauche'),
 a('Daigo','Le pin était à droite de la porte, et mon dernier négatif était celui de la gare.','Gare','droite'),
 a('Yuna','Le dernier cliché de mon voyage montre le jardin. Le pin poussait à droite de la porte quand on la regarde directement.','Jardin','droite')]),
 d('grinder@4','composite','Le moulin réparé deux fois',{views:[
 v('trace','Entaille du support',{direction:'droite',origin:'bord de la manivelle',detail:'bois intact'}),
 v('timeline','Bon de l’artisan',{events:[{date:'20 / 03',rank:20,mark:'axe',note:'remplacé'},{date:'10 / 03',rank:10,mark:'manivelle',note:'redressée'}]}),
 v('balance','Poids après réparation',{mass:520,refs:[480,500,520],material:'moulin'})]},
 'L’entaille part du bord de la manivelle ; celle-ci a été redressée avant le remplacement de l’axe. L’ensemble pèse 520 g. Hibiki reconnaît ce cumul.',[
 a('Ayame','Le moulin de 520 g s’est entaillé à droite de la manivelle. J’ai remplacé l’axe avant de redresser la manivelle.','droite','520 g','axe → manivelle'),
 a('Saki','Manivelle redressée puis axe remplacé ; mon moulin de 500 g a une entaille à droite.','droite','500 g','manivelle → axe'),
 a('Hibiki','Après le choc au bord de la manivelle droite, je l’ai fait redresser puis j’ai changé l’axe. Le moulin pèse maintenant 520 g.','droite','bord de la manivelle','520 g','manivelle → axe')]),
 d('bento@4','lock','La boîte au compartiment secret',{code:[2,0,1],contents:'grue',mark:'SORA'},
 'Les trois séries de points donnent 3–1–2. Les molettes ouvrent le compartiment qui contient la grue portant le nom Sora.',[
 a('Nana','J’avais rangé ma petite grue dans mon bentō, avec mon prénom inscrit à côté.','grue','NANA'),
 a('Rei','Dans le compartiment, il y a mon papier plié en papillon, signé Rei.','papillon','REI'),
 a('Sora','J’avais glissé dans la boîte une grue en papier portant mon prénom.','grue','SORA')]),
 d('musicbox@4','composite','La mélodie restaurée',{views:[
 v('audio','Cylindre à picots',{notes:[1,3,5,3,1]}),
 v('mechanism','Remontage',{mode:'spring',outcome:'ressort court',condition:'butée atteinte'}),
 v('timeline','Reçus de l’atelier',{events:[{date:'14 / 05',rank:14,mark:'ressort',note:'raccourci'},{date:'05 / 05',rank:5,mark:'cylindre',note:'remplacé'}]})]},
 'Le motif monte puis redescend et le ressort est court ; le cylindre a été changé avant le ressort. Shin décrit cette chronologie.',[
 a('Shin','J’ai d’abord fait remplacer le cylindre par un air qui monte puis redescend ; j’ai ensuite raccourci le ressort.','1-3-5-3-1','ressort court','cylindre → ressort'),
 a('Mizuki','L’air monte puis redescend, mais j’avais remplacé le ressort court avant le cylindre.','1-3-5-3-1','ressort court','ressort → cylindre'),
 a('Kenta','J’ai remplacé le cylindre puis raccourci le ressort, avec un air descendant puis ascendant.','5-3-1-3-5','ressort court','cylindre → ressort')]),
 d('fan@4','composite','Le vieil éventail du festival',{views:[
 v('fold','Papier plié',{mark:'prunier',detail:'bord'}),
 v('layers','Pigments de restauration',{layers:[{name:'bleu nuit',color:'#536c7c'},{name:'rouge',color:'#a85843'}],repair:'papier repris'}),
 v('trace','Pli abîmé',{direction:'vers le bord',origin:'coin du papier',detail:'nervure intacte'})]},
 'Le motif de prunier est posé sur une couche rouge au-dessus du bleu ; la déchirure part du coin sans casser la nervure. Chika seule décrit l’ensemble.',[
 a('Chika','Mon ancien papier bleu a été repris et recouvert de rouge, avec un prunier. Le coin s’est déchiré sans casser la nervure.','prunier','bleu nuit','rouge','coin du papier','nervure intacte'),
 a('Fumi','J’avais repeint le prunier bleu en rouge, mais la nervure s’est brisée.','prunier','bleu nuit','rouge','nervure cassée'),
 a('Isao','Ma déchirure part du coin et le papier est rouge sur bleu ; mon motif est une grue.','grue','rouge','coin du papier')]),
 d('lantern@4','composite','La projection du soir',{views:[
 v('light','Ombre de la lanterne',{mark:'lune',detail:'croissant'}),
 v('reflection','Cliché du seuil',{reflected:true,side:'droite',detail:'lune'}),
 v('layers','Écran de papier',{layers:[{name:'papier rouge',color:'#a85843'},{name:'papier ivoire',color:'#e4d7b6'}],repair:'écran doublé'})]},
 'La lune visible à droite du reflet était en réalité à gauche ; l’écran ivoire recouvre l’ancien rouge. Nozomi reconnaît ce montage.',[
 a('Nozomi','Ma lanterne projette une lune sur le côté gauche du seuil. J’ai doublé le papier rouge avec de l’ivoire.','lune','gauche','papier rouge','papier ivoire'),
 a('Tsubasa','Elle projette une lune à droite du seuil ; il y a du rouge sous l’ivoire.','lune','droite','papier rouge','papier ivoire'),
 a('Aki','La lune se projette à gauche, mais mon écran neuf est vert au-dessus du rouge.','lune','gauche','papier vert','papier rouge')]),
 d('clock@4','composite','Le réveil après trois passages',{views:[
 v('clock','Réglage de l’alarme',{hour:6,minute:45}),
 v('timeline','Factures de réparation',{events:[{date:'17 / 02',rank:17,mark:'cloche',note:'réglée'},{date:'12 / 02',rank:12,mark:'ressort',note:'changé'},{date:'02 / 02',rank:2,mark:'aiguille',note:'remplacée'}]})]},
 'Les dates donnent aiguille, ressort puis cloche. La sonnerie arrêtée sur 6 h 45 distingue Yoko de l’autre récit qui suit le même ordre.',[
 a('Suzu','J’avais fait remplacer l’aiguille puis le ressort et régler la cloche ; je réglais mon réveil à 7 h 15.','aiguille → ressort → cloche','07:15'),
 a('Yoko','J’ai changé l’aiguille, puis le ressort, puis réglé la cloche ; mon alarme est réglée à six heures quarante-cinq.','aiguille → ressort → cloche','06:45'),
 a('Rina','Mon alarme est à six heures quarante-cinq. Le ressort avait été remplacé avant l’aiguille, puis la cloche.','ressort → aiguille → cloche','06:45')]),
 d('binoculars@4','composite','Les deux points de vue',{views:[
 v('reflection','Photo du refuge',{reflected:true,side:'droite',detail:'pin'}),
 v('route','Correspondances du voyage',{stops:['MORI','KAWA','HOSHI','AOBA']}),
 v('focus','Plaque du refuge',{mark:'étoile',detail:'Refuge du Nord'})]},
 'L’image inversée place le pin à gauche en réalité ; le trajet passe par Kawa puis Hoshi, et la mise au point révèle le Refuge du Nord. Eri a suivi cette route.',[
 a('Hoshi','Je suis arrivé au Refuge du Nord par Mori, Kawa et Hoshi puis Aoba ; le pin était à droite de la porte.','Refuge du Nord','MORI → KAWA → HOSHI → AOBA','droite'),
 a('Eri','Mori, Kawa, Hoshi, Aoba ; mon refuge était celui du Nord, avec un pin à gauche de la porte.','Refuge du Nord','MORI → KAWA → HOSHI → AOBA','gauche'),
 a('Masao','Le pin se trouvait à gauche de la porte du refuge du Nord, mais j’ai traversé Hoshi avant Kawa.','Refuge du Nord','MORI → HOSHI → KAWA → AOBA','gauche')]),
 d('compass@4','composite','Le choc et le propriétaire',{views:[
 v('mirror','Marque de l’anneau',{mark:'R.S.'}),
 v('mechanism','Loquet de transport',{outcome:'loquet bloqué',condition:'aiguille immobile',mode:'gate'}),
 v('custody','Registre des prêts',{initial:'Ren',events:[{date:'24 / 09',rank:24,from:'Mina',to:'Haru',action:'prêt'},{date:'14 / 09',rank:14,from:'Ren',to:'Mina',action:'don'}]})]},
 'R.S. correspond à l’ancien propriétaire Ren. Il a donné sa boussole à Mina, qui l’a prêtée à Haru ; c’est Mina qui doit la récupérer.',[
 a('Ren','Les initiales R.S. sont les miennes. Cette boussole a bien un loquet bloqué.','R.S.','loquet bloqué','propriétaire:Ren'),
 a('Mina','On m’a donné la boussole marquée R.S. ; son loquet était bloqué et je l’ai ensuite prêtée.','R.S.','loquet bloqué','propriétaire:Mina'),
 a('Haru','J’avais en dernier la boussole dont l’aiguille ne bouge plus.','propriétaire:Haru','aiguille immobile')]),
 d('violincase@4','custody','Le cadeau de fin de concert',{initial:'Romi',events:[
 {date:'27 / 10',rank:27,from:'Hideo',to:'Romi',action:'prêt'},{date:'08 / 10',rank:8,from:'Romi',to:'Natsuki',action:'don'},{date:'15 / 10',rank:15,from:'Natsuki',to:'Hideo',action:'don'}]},
 'Romi l’a donné à Natsuki, puis Natsuki à Hideo. Le prêt du 27 à Romi ne modifie pas cette propriété.',[
 a('Romi','Cet étui m’appartenait avant le concert. Je l’ai récupéré le 27.','propriétaire:Romi'),
 a('Natsuki','Romi me l’avait offert, au début du mois.','propriétaire:Natsuki'),
 a('Hideo','Je l’ai reçu en cadeau à la mi-octobre puis je l’ai prêté à Romi.','propriétaire:Hideo')]),
 d('tape@4','composite','L’enregistrement interrompu',{views:[
 v('mechanism','Entraînement des bobines',{mode:'spool',outcome:'bobine droite immobile',condition:'gauche entraînée'}),
 v('fragment','Étiquette du programme',{parts:['CONCERT',' DE ','KAWA']}),
 v('timeline','Carnet de prise de son',{events:[{date:'12 / 12',rank:12,mark:'panne',note:'bobine arrêtée'},{date:'04 / 12',rank:4,mark:'concert',note:'enregistré'}]})]},
 'Le concert de Kawa a été enregistré avant la panne de la bobine droite : Keiko identifie ces trois éléments.',[
 a('Nori','La bobine droite est restée immobile, mais la panne a précédé l’enregistrement du concert de Kawa.','bobine droite immobile','CONCERT DE KAWA','panne → concert'),
 a('Hina','Le concert de Mori a précédé la panne de la bobine droite.','bobine droite immobile','CONCERT DE MORI','concert → panne'),
 a('Keiko','Après l’enregistrement du concert de Kawa, la bobine droite s’est immobilisée alors que la gauche était encore entraînée.','bobine droite immobile','CONCERT DE KAWA','concert → panne')])
];
