// Cosmetic rewards stay separate from independent assessments.
export const neighbors={
 leo:['Leo','Soccer','soccer','#2477ae'],
 hana:['Hana','Hide and seek','seek','#c94751'],
 mia:['Mia','Tag','tag','#298466'],
 oliver:['Oliver','Build a bridge','lake','#a65422'],
 bella:['Bella','Piano duet','piano','#8156bc']
};
export const regions={town:'Sunbeam Village',hall:'Learning Hall',lake:'Crystal Lake',forest:'Whispering Forest',farm:'Happy Farm',beach:'Sunny Beach',city:'Discovery City',mountain:'Adventure Mountain',dream:'Dream Island'};
export const shelves={
 bakery:['cookie','pizza','bakerybook','supplies'],
 greenhouse:['plant','array','weather','pattern','animal','magnet','gardenbook','nonfiction'],
 market:['shop','supplies','clock','sentence','memory','check'],
 pier:['penguin','boxes','float','water','reefbook','tower'],
 library:['birthdaybook','gardenbook','bakerybook','reefbook','marsbook','story','nonfiction','word','vocab','sentence','hunt'],
 home:['shape','mosaic','difference','memory','pattern','tower','robot','birthdaybook'],
 lake:['bridge','float','water','animal','hunt','treasure','nonfiction'],
 forest:['plant','animal','hunt','treasure','nonfiction','gardenbook'],
 farm:['apple','animal','array','difference','plant','supplies'],
 beach:['treasure','float','reefbook','fossil','penguin','boxes'],
 city:['magnet','circuit','robot','rocket','space','marsbook','clock','bridge','fossil','tower'],
 mountain:['weather','shadow','water','bridge','pattern','difference'],
 dream:['word','story','sentence','vocab','mosaic','shape','memory','shadow']
};
export function journal(w){
 const j=w.passport??={};
 for(const key of ['visits','projects','memories','earned','regions'])j[key]??={};
 return j;
}
export function played(p,id,buddy){
 const j=journal(p.sunbeam7);
 if(Object.hasOwn(neighbors,buddy)){
  const m=j.memories[buddy]??={};
  m[id]=(m[id]||0)+1;
 }
 if(j.earned[id])return 0;
 const n=['bridge','city','beach','farm','mountain','dream'].includes(id)?5:2;
 j.earned[id]=n;p.stars+=n;p.lifetimeStars+=n;
 return n;
}
export function notePattern(level,seed=1){
 const keys=[0,2,4,5,7,9,11,12];
 const length=Math.min(6,3+Math.floor(level/2));
 // Start with a rising three-note phrase. Keep the next phrases playable on the white keys.
 if(level===0)return [0,2,4];
 const size=Math.min(keys.length,4+Math.floor(level/2)),phrase=[];
 let key=seed%size;
 for(let i=0;i<length;i++){
  phrase.push(keys[key]);
  const step=1+((seed+i)%2);
  key=(key+((seed>>i)&1?step:-step)+size)%size;
 }
 return phrase;
}
