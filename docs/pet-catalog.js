const species = [
  ['puppy','Golden puppy','Sunny and loyal','Fetch','wags its tail','Biscuit'],
  ['kitten','Tabby kitten','Curious and gentle','Brushing','gives a little purr','Maple'],
  ['fox','Red fox','Quick and playful','Hide-and-seek','tilts its ears','Pip'],
  ['panda','Panda cub','Patient and cuddly','Snack time','rocks from paw to paw','Bamboo'],
  ['rabbit','Snow rabbit','Bouncy and brave','Jump course','twitches its nose','Clover'],
  ['dino','Baby dinosaur','Friendly and bold','Music','taps a little claw','Pebble'],
  ['dragon','Sapphire dragon','Warm and inventive','Music','ruffles its wings','Ember','science',3],
  ['penguin','Penguin chick','Sociable and cheerful','Bath time','flaps its flippers','Skipper','math',3],
  ['owl','Tawny owlet','Thoughtful and quiet','Story time','blinks its bright eyes','Hazel','english',3],
  ['tiger','Tiger cub','Adventurous and nimble','Jump course','swishes its striped tail','Mango','logic',3],
  ['unicorn','Meadow unicorn','Kind and imaginative','Brushing','shakes its shining mane','Aster','english',7],
  ['robot','Pocket robot','Musical and inventive','Fetch','wiggles its antenna','Bolt','logic',7]
];
export const pets = species.map(([id,name,personality,favorite,reaction,defaultName,subject,needed])=>({
  id,name,personality,favorite,reaction,defaultName,starter:!subject,subject,needed
}));
const petById=Object.fromEntries(pets.map(pet=>[pet.id,pet]));
const labels={math:'math',science:'science',english:'reading',logic:'puzzle'};
const base='./assets/pets4/';
export function petImage(id,pose='idle') {
  const pet=petById[id] || petById.fox;
  const suffix=['happy','sleep','run'].includes(pose)?'-'+pose:'';
  return base+pet.id+suffix+'.webp';
}
const products=[
  ['ball','Tennis ball',20,'toy','A moss-green ball to throw at the playground.'],
  ['teddy','Honey bear',40,'toy','A soft bear for a cuddle or a game of hide-and-seek.'],
  ['scarf','Coral scarf',30,'neck','A hand-knitted scarf for chilly walks.'],
  ['pack','Trail backpack',70,'back','A tiny trail pack for walks around the village.'],
  ['hat','Sunshine cap',80,'head','A bright cap with a turquoise feather.'],
  ['collar','Star collar',35,'neck','A little golden star for your companion.'],
  ['bed','Cozy nest',60,'rest','A soft nest to curl up in at home.'],
  ['blanket','Lavender quilt',55,'rest','A warm woven quilt for snoozing.'],
  ['brush','Beechwood brush',25,'tool','A special wooden brush for grooming time.'],
  ['bowl','Lagoon bowl',35,'dish','A turquoise ceramic bowl for fresh water.'],
  ['duck','Puddle duck',35,'toy','A bobbing bath toy with a sunshine-yellow beak.'],
  ['jump','Rainbow hurdles',85,'course','A colorful jump set for the playground.']
];
export const petItems=Object.fromEntries(products.map(([id,name,price,slot,description])=>[id,{id,name,price,slot,description}]));
export function itemImage(id){return petItems[id]?base+'item-'+id+'.webp':'';}
export const isPet=id=>Object.hasOwn(petById,id);
const uniqueIds=(list,valid)=>[...new Set((Array.isArray(list)?list:[]).filter(k=>typeof k==='string'&&valid(k)))];
function object(value){return value && typeof value==='object' && !Array.isArray(value)?value:{};}
function points(value){return Number.isSafeInteger(value)&&value>0?Math.min(value,1000000):0;}
export function ensurePetState(p) {
  const c=p.petCare=object(p.petCare);
  c.owned=uniqueIds(c.owned,k=>Object.hasOwn(petItems,k));
  c.residents=uniqueIds(c.residents,isPet);
  c.specials=uniqueIds(c.specials,id=>isPet(id)&&!petById[id].starter);
  const selected=isPet(p.pet)?p.pet:'fox';
  p.pet=selected;
  if(!c.residents.includes(selected)) c.residents.push(selected);
  if(!petById[selected].starter&&!c.specials.includes(selected))c.specials.push(selected);
  c.names=Object.fromEntries(Object.entries(object(c.names)).filter(([id,n])=>isPet(id)&&typeof n==='string').map(([id,n])=>[id,n.trim().slice(0,24)]));
  c.friends=Object.fromEntries(Object.entries(object(c.friends)).filter(([id])=>isPet(id)).map(([id,n])=>[id,points(n)]));
  c.worn=Object.fromEntries(Object.entries(object(c.worn)).filter(([slot,id])=>c.owned.includes(id)&&petItems[id]?.slot===slot));
  c.credited=uniqueIds(c.credited,id=>id.length>0&&id.length<=100).slice(-100);
  c.goal=typeof c.goal==='string'&&Object.hasOwn(petItems,c.goal)&&!c.owned.includes(c.goal)?c.goal:null;
  const totals={};
  for(const record of Object.values(object(p.records))){
    if(record && Object.hasOwn(labels,record.subject)) totals[record.subject]=(totals[record.subject]||0)+points(record.independent);
  }
  for(const pet of pets)if(!pet.starter&&(totals[pet.subject]||0)>=pet.needed&&!c.specials.includes(pet.id))c.specials.push(pet.id);
  return c;
}
export function petUnlocked(p,id) {
  const c=ensurePetState(p);
  return Boolean(petById[id]&&(petById[id].starter||c.specials.includes(id)));
}
export function petUnlockText(pet) {
  return pet.starter?'Ready to adopt':'Complete '+pet.needed+' '+labels[pet.subject]+' adventures independently.';
}
export function adoptPet(p,id,name) {
  if(!petUnlocked(p,id))return false;
  const c=ensurePetState(p);
  if(p.pet && p.petName)c.names[p.pet]=String(p.petName).trim().slice(0,24);
  const newName=String(name||c.names[id]||petById[id].defaultName).trim().slice(0,24)||petById[id].defaultName;
  if(!c.residents.includes(id))c.residents.push(id);
  p.pet=id;p.petName=newName;c.names[id]=newName;return true;
}
export function buyPetItem(p,id) {
  const c=ensurePetState(p);
  if(!Object.hasOwn(petItems,id))return 'unknown';
  if(c.owned.includes(id))return 'owned';
  if(!Number.isSafeInteger(p.stars)||p.stars<petItems[id].price)return 'funds';
  p.stars-=petItems[id].price;c.owned.push(id);
  if(c.goal===id)c.goal=null;
  return 'bought';
}
export function equipPetItem(p,id) {
  const c=ensurePetState(p);
  if(!c.owned.includes(id))return false;
  const {slot}=petItems[id];
  if(c.worn[slot]===id)delete c.worn[slot];else c.worn[slot]=id;
  return true;
}
export function creditPetAdventure(p,roundUID) {
  const c=ensurePetState(p);
  if(!roundUID||typeof roundUID!=='string'||c.credited.includes(roundUID))return false;
  c.credited=[...c.credited,roundUID].slice(-100);
  c.friends[p.pet]=Math.min(1000000,(c.friends[p.pet]||0)+2);return true;
}
export const careActions=['head','nose','belly','feed','water','brush','bath','dance','sleep','wake','call','fetch','seek','jump','toy','walk'];
export function practiceCare(p,action,now=new Date()) {
  if(!careActions.includes(action))return false;
  const c=ensurePetState(p);
  const day=now.getFullYear()+'-'+(now.getMonth()+1)+'-'+now.getDate();
  if(c.careDay!==day){c.careDay=day;c.dayActs=[];}
  const key=p.pet+'-'+action;
  c.dayActs=uniqueIds(c.dayActs,k=>k.length<30).slice(-220);
  if(c.dayActs.includes(key))return false;
  c.dayActs.push(key);c.friends[p.pet]=Math.min(1000000,(c.friends[p.pet]||0)+1);return true;
}
export function friendLabel(n){return n>=60?'Kindred spirits':n>=25?'Adventure pals':n>=8?'Good friends':'Getting acquainted';}
