// The two samples in each dossier are hand-authored schematics of real
// relationships in the corresponding model (features 7 and 8).
// The labels identify the sample; the drawing, not the dialogue, carries the clue.
const line=(d,stroke='#4b3b30',width=2.7)=>'<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
const rect=(x,y,w,h,fill='#d5bc8c')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+fill+'"/>';
const dot=(x,y,r=4,fill='#a67c45')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
const screw=(x,y)=>dot(x,y,5)+line('M'+(x-3)+' '+(y+3)+'l6 -6','#67503b',1.2);
const pale='#f4e8cf',metal='#aa9e86',ink='#4b3b30',red='#985b43';
const ref=d=>line(d,'#89775c',1.4);
const shape=(d,fill='#ad8d5c')=>'<path d="'+d+'" fill="'+fill+'" stroke="#796043" stroke-width="1"/>';
const branch=(v)=>screw(41,25)+line('M9 29L70 29')+line('M'+(v?52:30)+' 29l8 -13',red);
const past=(v)=>rect(8,10,64,30,metal)+screw(48,25)+line('M15 25H'+(v?65:38),red);
const tick=(v)=>ref('M12 37V29M26 37V29M40 37V17M54 37V29M68 37V29')+line('M'+(v?47:40)+' 8V'+(v?29:17),red);
const radialTick=(v)=>dot(40,25,22,metal)+dot(40,25,14,'#635d50')+ref('M22 13L27 17M29 5L32 10M40 3V11M51 5L48 10M58 13L53 17')+line(v?'M40 25L38 10':'M40 25V10','#e3c18b',3);
const hinge=(v)=>rect(33,8,30,29,metal)+line('M10 44L'+(v?'48 37':'33 37'),red);
const seam=(v)=>rect(8,8,64,34,'#c7a576')+ref('M8 28H72')+line('M40 10V'+(v?28:40),ink);
const arcMark=(v)=>dot(40,25,19,metal)+dot(55,16,3)+line(v?'M17 25Q29 2 62 12':'M17 25Q28 4 47 10',red);
const profiles=(names,stories)=>names.map((name,i)=>({name,story:stories[i]}));
const caseData=(names,stories,samples)=>({profiles:profiles(names,stories),samples});

export const mysteries={
 compass:caseData(['Mina','Haru','Ren'],[
  'J’ai remis en état ma boussole avant ma randonnée. Mes gabarits personnels sont restés dans mon carnet.',
  'Je voyage avec la boussole de mon père, que j’ai réparée moi-même. Voici les deux essais que j’ai gardés.',
  'Ma boussole revient de mon petit atelier. J’ai emporté mes fiches de réglage pour le trajet.'
 ],[
  ['Calque de la rose',v=>dot(23,18,3)+ref('M23 18L9 32M23 18L37 4')+line(v?'M35 32H68':'M38 40L62 16',red)+ref('M18 18H28M23 13V23')],
  ['Gabarit de l’anneau',v=>'<circle cx="40" cy="24" r="15" fill="none" stroke="#ad8d5c" stroke-width="7"/>'+rect(34,39,12,8,metal)+ref('M40 43V31')+line(v?'M49 8l-1 8':'M40 5V13',red)]
 ]),
 camera:caseData(['Akemi','Daigo','Yuna'],[
  'J’ai remis mon appareil argentique en marche pour le voyage. Je garde mes calques de l’atelier.',
  'Mon appareil m’accompagne depuis mes débuts au studio. Ces deux fiches datent de ma dernière réparation.',
  'J’ai hérité de mon appareil photo et l’ai restauré. Mes essais sont dans la poche de ma sacoche.'
 ],[
  ['Calque de la semelle',v=>rect(11,7,58,36,metal)+screw(40,14)+ref('M40 21V40')+line('M'+(v?53:40)+' 23V39',red)],
  ['Empreinte du plomb',v=>dot(40,25,18,metal)+dot(40,25,2,'#766653')+line('M12 '+(v?13:25)+'H68',red)]
 ]),
 fan:caseData(['Chika','Fumi','Isao'],[
  'J’ai raccommodé mon éventail de scène après une répétition. Voici mes essais de couture et de papier.',
  'Mon éventail m’a suivi pendant tout le festival. J’ai gardé les échantillons de la réparation faite chez moi.',
  'J’ai restauré l’éventail que ma grand-mère m’avait offert. Mes bouts de papier et de soie sont encore dans ma trousse.'
 ],[
  ['Échantillon de lacet',v=>shape('M20 46L49 4L58 10L32 46Z')+dot(40,25,4)+line('M26 39Q13 8 40 14Q60 8 '+(v?'47 20':'40 25'),red)],
  ['Échantillon de papier',v=>shape('M10 9Q40 -3 70 9L40 46Z',pale)+dot(40,44,3)+shape('M28 22H52L40 '+(v?10:35)+'Z',red)]
 ]),
 cat:caseData(['Emi','Goro','Hana'],[
  'J’ai façonné mon chat en céramique pour mon nouvel appartement. J’ai gardé le croquis du choc et mon tampon.',
  'Mon chat a survécu à un déménagement. Je conserve sa fiche de réparation et l’essai de mon propre sceau.',
  'J’ai offert à mon chat en terre une seconde vie après sa chute. Voici les deux empreintes faites à mon atelier.'
 ],[
  ['Croquis du talon',v=>rect(12,7,56,35,'#d7c0a3')+line('M12 29H68','#947354',4)+shape('M29 12L43 17L35 '+(v?29:40)+'L24 21Z',red)],
  ['Empreinte du sceau',v=>'<rect x="22" y="7" width="36" height="36" fill="none" stroke="#985b43" stroke-width="3"/>'+line('M31 25H'+(v?50:58),red,3)+line('M40 15V35',red)]
 ]),
 thermos:caseData(['Jun','Kaede','Maki'],[
  'Je prends mon thermos au travail depuis des années. J’ai cousu le manchon et essayé la peinture sur ces chutes.',
  'Mon thermos a souffert pendant une sortie en montagne. J’ai fait les reprises avec ces deux échantillons.',
  'Je tiens à mon thermos de voyage. J’ai gardé les essais de couture et de retouche réalisés pour lui.'
 ],[
  ['Chute du manchon',v=>rect(12,6,56,38,'#b19168')+ref('M12 25H68')+line(v?'M25 42L36 31M44 19L55 8':'M25 42L55 8',pale,4)],
  ['Essai de retouche',v=>rect(12,6,56,38,'#63746a')+shape('M27 8L47 10L53 24L33 27L23 19Z',pale)+line('M40 44L35 35L40 '+(v?20:31),'#e2cb94',3)]
 ]),
 bento:caseData(['Nana','Rei','Sora'],[
  'J’ai hérité de cette boîte à repas et repris son bois. Ces chutes viennent de ma réparation.',
  'Je transporte mon déjeuner dans ma boîte depuis l’école. J’ai conservé mes essais de menuiserie.',
  'J’ai réparé mon bento pour le reprendre au travail. Mes deux gabarits sont dans mon carnet.'
 ],[
  ['Chute de bois',v=>rect(10,6,60,38,'#be966a')+ref('M10 6H70M10 44H70')+shape(v?'M25 7H55L44 43H36Z':'M36 7H44L55 43H25Z',pale)],
  ['Calque du couvercle',v=>rect(10,8,60,34,'#be966a')+shape('M10 30L15 25L10 20Z',pale)+dot(40,26,3)+line('M15 30H'+(v?48:30)+'l9 -12H68',pale,3)]
 ]),
 tape:caseData(['Nori','Hina','Keiko'],[
  'J’enregistre les voix de ma famille avec mon magnétophone. J’ai conservé les empreintes des deux réparations.',
  'Je tiens à mon vieux magnétophone de chorale. Ces calques datent du jour où je l’ai réparé.',
  'Mon magnétophone a beaucoup voyagé. J’ai noté ses marques dans mon carnet d’entretien personnel.'
 ],[
  ['Calque du capot',v=>rect(10,8,60,34,metal)+line('M25 19V31M55 19V31','#b68d50',6)+line('M'+(v?55:40)+' 10V40',red)],
  ['Empreinte de la grille',v=>rect(10,8,60,34,metal)+rect(17,12,43,26,'#d3c7ac')+[23,34,45,56].map(x=>[18,25,32].map(y=>dot(x,y,1.9,ink)).join('')).join('')+line('M32 25Q46 34 '+(v?'56 25':'67 23'),red)]
 ]),
 clock:caseData(['Suzu','Yoko','Rina'],[
  'J’ai réparé le réveil qui m’accompagne depuis mon enfance. Mes relevés de l’atelier sont avec moi.',
  'Mon réveil sonnait mal après le déménagement. J’ai gardé le calque du cadran et celui de la coque.',
  'Je remonte mon réveil chaque soir. Voici les croquis faits lorsque j’ai remis son boîtier en état.'
 ],[
  ['Calque du cadran',tick],['Relevé du pontet',hinge]
 ]),
 radio:caseData(['Kai','Aoi','Itsuki'],[
  'Ma radio était celle de mon père. J’ai recopié ses deux anciennes marques avant de la remettre en marche.',
  'J’écoute les matchs sur ma radio depuis longtemps. Mes relevés personnels datent de sa réparation.',
  'Je ne quitte pas ma radio de voyage. J’ai gardé les croquis de son décor et de sa coque.'
 ],[
  ['Calque du décor',v=>rect(10,8,60,34,'#bf9c70')+rect(44,14,12,12,'#b87944')+line('M14 29H'+(v?65:39),pale,3)],
  ['Relevé du dos',branch]
 ]),
 trainmodel:caseData(['Mio','Toma','Yui'],[
  'J’ai monté ma petite locomotive à la main. J’ai gardé les pièces d’essai du conduit et du frein.',
  'Ma locomotive miniature a gagné son premier parcours. Voici les deux gabarits de son montage.',
  'Je construis mon réseau depuis des années. Ces schémas viennent de ma propre locomotive.'
 ],[
  ['Gabarit du conduit',v=>rect(7,22,66,8,metal)+rect(36,9,10,34,'#b88d4b')+rect(v?53:46,16,9,20,'#816c53')],
  ['Calque du frein',v=>dot(40,26,20,metal)+rect(33,8,14,13,pale)+line('M'+(v?46:40)+' 12V34',red)]
 ]),
 typewriter:caseData(['Riku','Nao','Koharu'],[
  'J’écris mes lettres avec ma machine réparée. Voici mes calques de la patte et de la molette.',
  'Cette machine m’a servi pendant mes études. J’ai gardé mes relevés après sa remise en état.',
  'Je tape mes recettes sur ma vieille machine. Mes essais de réglage sont dans mon sac.'
 ],[
  ['Empreinte de la patte',past],
  ['Calque de la molette',v=>dot(40,25,20,metal)+ref('M40 5V12M27 9L32 15M53 9L48 15')+line(v?'M40 25L46 14':'M40 25V12',red)]
 ]),
 musicbox:caseData(['Shin','Mizuki','Kenta'],[
  'J’ai remis en état ma boîte à musique pour l’anniversaire de ma sœur. Je garde les essais de décor et de mécanique.',
  'Ma boîte à musique m’attendait chez mes parents. J’ai conservé les deux calques de sa réparation.',
  'La mélodie de ma boîte me rappelle mon enfance. Mes deux échantillons viennent de mon petit atelier.'
 ],[
  ['Calque du décor',v=>rect(10,8,60,34,'#a67b56')+dot(48,25,5,pale)+line('M14 25H'+(v?65:38),'#e2bc73',3)],
  ['Gabarit du peigne',v=>rect(13,7,7,36,metal)+[12,20,28,36].map(y=>line('M20 '+y+'H49','#968e80',3)).join('')+rect(54,16,8,18,'#b88d4b')+line('M20 25L'+(v?'54 29':'49 19'),red)]
 ]),
 grinder:caseData(['Ayame','Saki','Hibiki'],[
  'Je mouds mon café chaque matin avec mon moulin réparé. Mes deux calques de restauration sont dans mon carnet.',
  'J’ai remis le moulin de mon grand-père en service. J’ai gardé les essais de la couronne et du bois.',
  'Mon moulin vient de ma première cuisine. Je conserve mes relevés de l’ancienne réparation.'
 ],[
  ['Calque de la couronne',v=>rect(10,7,60,36,metal)+screw(40,35)+ref('M40 11V27')+line('M'+(v?53:40)+' 8V21',red)],
  ['Empreinte du bois',v=>rect(10,6,60,38,'#bc9469')+ref('M10 36H70')+shape('M29 9L47 16L36 '+(v?28:36)+'L26 18Z',red)]
 ]),
 lantern:caseData(['Nozomi','Tsubasa','Aki'],[
  'J’ai réparé ma lanterne avant le camping. J’ai gardé les calques du bouton et du réservoir.',
  'Ma lanterne éclaire encore mon jardin. Ces deux empreintes datent de la réparation que j’ai faite.',
  'Je prends ma lanterne à chaque sortie de nuit. Voici mes notes personnelles de remise en état.'
 ],[
  ['Calque du bouton',radialTick],['Empreinte du réservoir',seam]
 ]),
 binoculars:caseData(['Hoshi','Eri','Masao'],[
  'J’emporte mes jumelles pour observer les oiseaux. Je garde deux calques de la remise en état.',
  'J’ai réparé les jumelles que j’utilisais en mer. Mes relevés optiques sont dans ma sacoche.',
  'Je surveille les étoiles avec mes jumelles. Les deux empreintes datent de leur restauration.'
 ],[
  ['Calque du pont',v=>rect(9,8,62,34,metal)+line(v?'M29 14L18 25L29 36M51 14L62 25L51 36':'M18 14L29 25L18 36M62 14L51 25L62 36',red,3)],
  ['Empreinte de l’oculaire',arcMark]
 ]),
 violincase:caseData(['Romi','Natsuki','Hideo'],[
  'Je transporte mon violon dans cet étui depuis le conservatoire. J’ai relevé les marques de mes accessoires et de la poignée.',
  'Mon étui m’a suivi pendant toutes mes répétitions. Voici les calques de mon dernier entretien.',
  'J’ai réparé mon étui de violon avant le concert. Mes empreintes de contrôle sont restées dans mon carnet.'
 ],[
  ['Empreinte de la colophane',v=>shape('M17 10H63V40H17V29L25 25L17 20Z','#c08d4b')+line(v?'M22 14L42 30L60 32':'M25 25L42 30L60 32',red)],
  ['Relevé de la poignée',v=>screw(15,25)+screw(48,22)+line('M18 31L70 20')+line('M'+(v?'57 23':'39 27')+'l8 9',red)]
 ])
};

export function renderEvidence(kind,index,value){
 const [label,draw]=mysteries[kind].samples[index];
 return '<figure class="evidence-piece"><svg class="evidence-sample" viewBox="0 0 80 50" role="img" aria-label="'+label+'"><rect width="80" height="50" rx="4" fill="#ede2cb"/>'+draw(value)+'</svg><figcaption>'+label+'</figcaption></figure>';
}
