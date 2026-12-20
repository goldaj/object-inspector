// Fixed identities shared by all five difficulty levels; atlas tiles never
// depend on the round seed, witness order, owner or evidence bits.
const sheets = [
  ['Mina','Haru','Ren','Akemi','Daigo','Yuna','Chika','Fumi','Isao','Emi','Goro','Hana'],
  ['Jun','Kaede','Maki','Nana','Rei','Sora','Nori','Hina','Keiko','Suzu','Yoko','Rina'],
  ['Kai','Aoi','Itsuki','Mio','Toma','Yui','Riku','Nao','Koharu','Shin','Mizuki','Kenta'],
  ['Ayame','Saki','Hibiki','Nozomi','Tsubasa','Aki','Hoshi','Eri','Masao','Romi','Natsuki','Hideo']
];
export const portraitAssets = Object.freeze([...sheets.map((_,i)=>'./portraits/travelers-'+String(i+1).padStart(2,'0')+'.webp'),'./portraits/ban.webp']);
export const portraits = Object.freeze(Object.fromEntries([
  ...sheets.flatMap((names,i)=>names.map((name,j)=>[name,Object.freeze({
    src:portraitAssets[i],columns:4,rows:3,column:j%4,row:Math.floor(j/4)
  })])),
  ['Ban',Object.freeze({src:portraitAssets[4],columns:1,rows:1,column:0,row:0})]
]));
export const portraitFor = name=>Object.hasOwn(portraits,name)?portraits[name]:null;
