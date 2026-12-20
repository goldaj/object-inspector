// Averti: authored observations, each anchored to the object or one of its contents.
// Names refer to the existing, illustrated traveler identities.
export const account=(name,story,...want)=>({name,story,want});
export const dossier=(key,mechanic,title,evidence,proof,accounts)=>({key,mechanic,title,evidence,proof,accounts});
const a=account,d=dossier;
export const firstInvestigations=[
 d('thermos@1','motif','La housse brodée',{mark:'grue',surface:'housse du thermos',detail:'fil indigo'},
 'La grue brodée sur la housse est la signature personnelle de Mina, non une simple couleur.',[
 a('Mina','Ma sœur brode une grue sur toutes les housses qu’elle me confectionne.','grue'),
 a('Haru','La mienne porte une branche de pin, mon arbre favori.','pin'),
 a('Ren','J’avais commandé une housse avec une feuille de ginkgo.','ginkgo')]),
 d('radio@1','dial','Le repère du cadran',{station:'AOBA 88.4',program:'bulletin côtier',frequency:2,channels:['MORI 84.2','KAWA 86.6','AOBA 88.4','HOSHI 91.0']},
 'La petite marque au crayon tombe devant Aoba 88,4, la fréquence habituelle d’Itsuki.',[
 a('Kai','Je n’écoute que Mori le matin ; j’ai marqué sa fréquence au crayon.','MORI 84.2'),
 a('Aoi','J’ai marqué la fréquence de Kawa, mon émission de cuisine.','KAWA 86.6'),
 a('Itsuki','J’ai fait une petite marque pour retrouver Aoba et le bulletin côtier.','AOBA 88.4')]),
 d('cat@1','inscription','Sous le socle',{mark:'E.M.',surface:'socle en céramique',decoy:'工房 13'},
 'Sous le socle se trouvent les initiales E.M., celles d’Emi Mori.',[
 a('Emi','Emi Mori. J’ai signé mon chat avant de le faire cuire.','E.M.'),
 a('Goro','Goro Sato. Mon porte-bonheur est lui aussi une pièce de potier signée.','G.S.'),
 a('Hana','Hana Aki. J’ai gravé mes initiales lorsque j’ai reçu le chat.','H.A.')]),
 d('trainmodel@1','pair','Le raccord du wagon',{shape:'triangle',edge:'double',surface:'attelage miniature'},
 'La pièce d’attelage a deux ergots et un passage triangulaire, celui du réseau de Toma.',[
 a('Mio','Mon petit réseau emploie des attelages ronds à deux ergots.','cercle','double'),
 a('Toma','J’ai fabriqué les attelages triangulaires à deux ergots de mon réseau.','triangle','double'),
 a('Yui','Mes modèles sont tous raccordés par un seul ergot et une ouverture carrée.','carré','simple')]),
 d('typewriter@1','lid','La fiche sous le ruban',{contents:'papillon',mark:'N.S.',surface:'capot du ruban'},
 'Une étiquette N.S. portant le papillon se trouve sous le capot ; c’est le repère personnel de Nao.',[
 a('Riku','J’ai laissé sous le capot un petit ticket avec une lune.','lune'),
 a('Nao','Je range mon ticket au papillon sous le capot quand je change le ruban.','papillon'),
 a('Koharu','Le ticket que j’ai laissé dans le mien montre une feuille.','ginkgo')]),
 d('camera@1','photo','Le dernier négatif',{frames:[{place:'Gare',detail:'horloge'},{place:'Pont',detail:'rivière'},{place:'Jardin',detail:'grue'}],focus:2},
 'Le dernier négatif montre le jardin et sa grue en pierre, le dernier sujet photographié par Yuna.',[
 a('Akemi','Mon dernier cliché était l’horloge de la gare, avant de ranger l’appareil.','Gare','horloge'),
 a('Daigo','J’ai rangé l’appareil après avoir photographié la rivière depuis le pont.','Pont','rivière'),
 a('Yuna','La grue en pierre du jardin était mon dernier cliché.','Jardin','grue')]),
 d('grinder@1','lid','La trémie oubliée',{contents:'café',mark:'grains',surface:'trémie du moulin'},
 'Le moulin garde des grains de café entiers, contrairement aux deux usages alternatifs.',[
 a('Ayame','Je venais de remplir le moulin de grains de café.','café'),
 a('Saki','Je m’en sers uniquement pour écraser les graines de sésame.','sésame'),
 a('Hibiki','J’avais mis des baies de poivre noir dans la trémie.','poivre')]),
 d('bento@1','pair','Le fermoir retrouvé',{shape:'carré',edge:'simple',surface:'fermoir de boîte'},
 'Le fermoir carré à ergot unique est compatible avec la pièce décousue que possède Rei.',[
 a('Nana','J’ai conservé la moitié ronde de mon fermoir à ergot unique.','cercle','simple'),
 a('Rei','Mon fermoir carré n’avait qu’un seul ergot ; j’en ai gardé l’autre moitié.','carré','simple'),
 a('Sora','La fermeture triangulaire de ma boîte a deux ergots.','triangle','double')]),
 d('musicbox@1','audio','Les trois notes',{notes:[1,3,5],surface:'cylindre à picots'},
 'Les trois picots produisent une mélodie qui monte du grave à l’aigu, celle de Mizuki.',[
 a('Shin','Le petit air de la boîte descend de trois notes.','5-3-1'),
 a('Mizuki','C’est un air de trois notes qui monte doucement.','1-3-5'),
 a('Kenta','Le mien joue deux notes basses identiques puis une haute.','1-1-5')]),
 d('fan@1','fold','La peinture du rabat',{mark:'prunier',detail:'trois pétales',surface:'papier plié'},
 'Les plis alignés réunissent une branche de prunier à trois pétales, le dessin personnel de Chika.',[
 a('Chika','J’ai peint une branche de prunier sur le rabat.','prunier'),
 a('Fumi','J’avais décoré le mien d’une lune.','lune'),
 a('Isao','Le motif que j’ai peint sur l’éventail est un ginkgo.','ginkgo')]),
 d('lantern@1','light','La lumière découpée',{mark:'lune',detail:'croissant',surface:'abat-jour ajouré'},
 'Allumée, la lanterne projette un croissant de lune découpé par Nozomi.',[
 a('Nozomi','J’ai découpé une lune dans l’écran de ma lanterne.','lune'),
 a('Tsubasa','J’ai taillé une petite étoile dans l’écran.','étoile'),
 a('Aki','La mienne projette le dessin d’une grue.','grue')]),
 d('clock@1','clock','L’heure du premier train',{hour:5,minute:40,surface:'réglage de sonnerie'},
 'La petite aiguille de sonnerie indique 05:40, le réveil réglé par Suzu.',[
 a('Suzu','Je règle le réveil à cinq heures quarante pour arriver à la gare.','05:40'),
 a('Yoko','J’avais réglé ma sonnerie à six heures quinze.','06:15'),
 a('Rina','Mon réveil sonne à sept heures précises.','07:00')]),
 d('binoculars@1','focus','Le médaillon de l’étui',{mark:'pin',detail:'branche',surface:'médaillon sous l’oculaire'},
 'En mettant au point, le petit médaillon révèle la branche de pin de Hoshi.',[
 a('Hoshi','J’ai ajouté une branche de pin miniature sur l’étui.','pin'),
 a('Eri','Mon médaillon représente trois pétales.','prunier'),
 a('Masao','Le petit médaillon que j’ai posé est une grue.','grue')]),
 d('compass@1','mirror','Le revers poli',{mark:'R.S.',surface:'inscription du col',decoy:'AOBA'},
 'Le reflet permet de relire R.S., gravure de Ren Sato.',[
 a('Mina','Mina Mori. Mon père avait fait graver ses initiales M.M.','M.M.'),
 a('Haru','Haru Abe. Ma gravure personnelle est H.A.','H.A.'),
 a('Ren','Ren Sato. J’avais demandé à ce que mes initiales soient gravées.','R.S.')]),
 d('violincase@1','fragment','Le billet déchiré',{parts:['GARE ','DU ','NORD'],surface:'billet dans la poche'},
 'Les trois fragments reconstituent GARE DU NORD, la provenance du billet conservé par Romi.',[
 a('Romi','J’ai gardé le billet de la gare du Nord dans l’étui.','GARE DU NORD'),
 a('Natsuki','Mon billet souvenir vient de la gare du Sud.','GARE DU SUD'),
 a('Hideo','J’avais conservé le billet de la gare du Lac.','GARE DU LAC')]),
 d('tape@1','route','Le ticket sous la dragonne',{stops:['AOBA','MORI','KAWA'],surface:'ticket oblitéré'},
 'Le dernier compostage du ticket est Kawa, la destination de Keiko.',[
 a('Nori','Je n’avais pris mon baladeur que jusqu’à Mori.','MORI'),
 a('Hina','J’ai terminé mon trajet à Aoba.','AOBA'),
 a('Keiko','J’ai emporté le baladeur jusqu’à Kawa ; le billet est resté sous la dragonne.','KAWA')])
];
