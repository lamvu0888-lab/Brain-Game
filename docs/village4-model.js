// The town keeps placement independent from earning a building or owning furniture.
const property = (label, art, type, price=0, activities=[]) => ({label,art,type,price,activities});
export const structures = {
 cottage:property('Cottage','cottage','home'),
 tree:property('Apple tree','tree','building',0,['apple','hunt','difference']),
 cookie:property('Bakery','cookie','building',150,['cookie','boxes','shop']),
 penguin:property('Penguin dock','penguin','building',150,['penguin','water','float']),
 pizza:property('Pizza kitchen','pizza','building',150,['pizza','shop','cookie']),
 shop:property('Market stall','shop','building',160,['shop','clock','boxes']),
 plant:property('Greenhouse','plant','building',175,['plant','weather','array']),
 animal:property('Wildlife lodge','treehouse','building',175,['animal','hunt','fossil']),
 word:property('Library','story','building',175,['word','vocab','sentence']),
 story:property('Story castle','story','building',220,['story','nonfiction','mosaic']),
 robot:property('Science workshop','robot','building',200,['robot','magnet','circuit']),
 apple:property('Orchard kitchen','cookie','building',180,['apple','array','pizza']),
 pine:property('Pine','pine','decoration'), path:property('Path','path','decoration'),
 bench:property('Bench','bench','decoration'), flowers:property('Flower bed','flowers','decoration'),
 bridge:property('Garden bridge','bridge','decoration',50),
 fountain:property('Fountain','fountain','decoration',100),
 'festival-fountain':property('Festival fountain','fountain','prize'),
 'museum-banner':property('Museum banner','banner','prize'),
 'forest-lantern':property('Forest lantern','lamp','prize'),
 'sea-mosaic':property('Seashell walk','path','prize')
};
export const districts = {
 meadow:{label:'Sunrise Meadow',start:0,count:16,price:0},
 forest:{label:'Fernwood Forest',start:16,count:12,price:200},
 beach:{label:'Shell Beach',start:28,count:12,price:300},
 mountain:{label:'Snowcap Ridge',start:40,count:12,price:400},
 space:{label:'Starlight Park',start:52,count:12,price:500}
};
const byId=(table,k)=>typeof k==='string'&&Object.hasOwn(table,k);
const validLot=lot=>Number.isInteger(lot)&&lot>=0&&lot<64;
const basePieces=['cottage','pine','path','bench','flowers'];
export const furnishings={
 chair:{label:'Reading chair',art:'chair'},lamp:{label:'Floor lamp',art:'lamp',price:50},
 bed:{label:'Pet bed',item:true},blanket:{label:'Blanket',item:true},bowl:{label:'Food bowl',item:true},teddy:{label:'Teddy bear',item:true},jump:{label:'Jump rail',item:true}
};
export function ensureTown(p) {
 if(!p.town4 || p.town4.version!==1 || typeof p.town4.lots!=='object'|| !p.town4.lots){
   const lots={};
   for(const [key,lot] of Object.entries(p.homeLots||{}))if(byId(structures,key)&&validLot(lot))lots[lot]=key;
   if(!Object.values(lots).includes('cottage'))lots[Array.from({length:16},(_,i)=>(i+4)%16).find(i=>!lots[i])??4]='cottage';
   for(const [lot,key] of Object.entries(p.decorations||{}))if(byId(structures,key)&&validLot(+lot)&&!lots[lot])lots[lot]=key;
   p.town4={version:1,owned:[],levels:{},district:'meadow',expansions:[],night:false,lots,rooms:{1:'chair'}};
 }
 const t=p.town4;
 if(!Array.isArray(t.owned))t.owned=[];
 if(!Array.isArray(t.expansions))t.expansions=t.forest?['forest']:[];
 if(typeof t.levels!=='object'||!t.levels)t.levels={};
 if(typeof t.rooms!=='object'||!t.rooms)t.rooms={1:'chair'};
 if(!byId(districts,t.district)||t.district!=='meadow'&&!t.expansions.includes(t.district))t.district='meadow';
 return t;
}
export function owns(p,key){
 const t=ensureTown(p);
 return byId(structures,key) && Boolean(basePieces.includes(key)||p.unlocked?.includes(key)||t.owned.includes(key)||p.projectItems?.includes(key));
}
const pay=(p,cost)=>{if(!Number.isSafeInteger(p.stars)||p.stars<cost)return false;p.stars-=cost;return true;};
export function buyStructure(p,key){
 const t=ensureTown(p),s=byId(structures,key)&&structures[key];
 if(!s||s.price<=0||owns(p,key)||!pay(p,s.price))return false;
 t.owned.push(key);return true;
}
export function buyDistrict(p,key){
 if(!byId(districts,key)||key==='meadow')return false;
 const t=ensureTown(p);
 if(t.expansions.includes(key)||!pay(p,districts[key].price))return false;
 t.expansions.push(key);return true;
}
export function buildLevel(p,key){
 const v=ensureTown(p).levels[key];return v===2||v===3?v:1;
}
export function upgradePrice(level){return level===1?75:level===2?125:null;}
export function upgradeBuilding(p,key,expectedLevel){
 const t=ensureTown(p),price=upgradePrice(expectedLevel);
 if(!owns(p,key)||structures[key].type!=='building'||!Object.values(t.lots).includes(key)||price===null||buildLevel(p,key)!==expectedLevel||!pay(p,price))return false;
 t.levels[key]=expectedLevel+1;return true;
}
export function landOwned(p,lot){
 if(!validLot(lot))return false;
 const id=Object.keys(districts).find(k=>lot>=districts[k].start&&lot<districts[k].start+districts[k].count);
 return id==='meadow'||ensureTown(p).expansions.includes(id);
}
function mirror(p){
 const t=ensureTown(p);p.homeLots={};p.decorations={};
 for(const [lot,key] of Object.entries(t.lots)){
  if(+lot>=16 || !byId(structures,key))continue;
  if((p.unlocked||[]).includes(key))p.homeLots[key]=+lot;
  else if(['pine','path','flowers','bench'].includes(key))p.decorations[lot]=key;
 }
}
export function placePiece(p,key,lot){
 const t=ensureTown(p);if(!landOwned(p,lot)||!owns(p,key)||t.lots[lot])return false;
 if(structures[key].type!=='decoration')for(const [old,val]of Object.entries(t.lots))if(val===key)delete t.lots[old];
 t.lots[lot]=key;mirror(p);return true;
}
export function clearPlot(p,lot){
 const t=ensureTown(p);
 if(!landOwned(p,lot)||!t.lots[lot]||t.lots[lot]==='cottage')return false;
 delete t.lots[lot];mirror(p);return true;
}
export function resetVillageLayout(p){
 const t=ensureTown(p);t.district='meadow';t.facing={};t.lots={4:'cottage'};t.rooms={1:'chair'};mirror(p);
}
export const resetVillage4=resetVillageLayout;
export function furnitureOwned(p,key,petOwned=[]){
 if(!byId(furnishings,key))return false;
 return key==='chair'||ensureTown(p).owned.includes('room-'+key)||petOwned.includes(key);
}
export function buyFurniture(p,key){
 if(!byId(furnishings,key)||!furnishings[key].price||furnitureOwned(p,key)||!pay(p,furnishings[key].price))return false;
 ensureTown(p).owned.push('room-'+key);return true;
}
export function putFurniture(p,key,slot,petOwned=[]){
 const t=ensureTown(p);
 if(!furnitureOwned(p,key,petOwned)||!Number.isInteger(slot)||slot<0||slot>3||t.rooms[slot])return false;
 for(const [old,val] of Object.entries(t.rooms))if(val===key)delete t.rooms[old];
 t.rooms[slot]=key;return true;
}

// Walks project to an authored segment and then run along the shortest connected street.
// Nodes follow landmarks in the native 1536 × 1024 miniature, including a loop around the fountain.
export const nodes={
 north:[51,35],ne:[60,40],east:[63,47],se:[59,50],south:[51,53],sw:[43,51],west:[39,47],nw:[40,40],
 oven:[31,50],bakery:[25,48],hill1:[35,33],hill2:[27,27],hill3:[17,24],orchard:[13,22],
 castle:[52,25],garden1:[65,32],garden2:[71,26],greenhouse:[83,26],
 market:[79,49],park1:[58,58],park2:[58,67],workshop:[70,78],dock1:[23,53],dock2:[18,60],dock3:[18,69],harbor:[22,75]
};
const links=[['north','ne','east','se','south','sw','west','nw','north'],['north','castle'],['ne','garden1','garden2','greenhouse'],['east','market'],['nw','hill1','hill2','hill3','orchard'],['west','oven','bakery','dock1','dock2','dock3','harbor'],['south','park1','park2','workshop']];
const roads=links.flatMap(line=>line.slice(1).map((b,i)=>[line[i],b]));
const dist=(a,b)=>Math.hypot((a[0]-b[0])*1.5,a[1]-b[1]);
function closest(xy){
 let best={d:Infinity};
 for(const [a,b] of roads){
  const p=nodes[a],q=nodes[b],dx=(q[0]-p[0])*1.5,dy=q[1]-p[1];
  const t=Math.max(0,Math.min(1,(((xy[0]-p[0])*1.5)*dx+(xy[1]-p[1])*dy)/(dx*dx+dy*dy)));
  const position=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],d=dist(position,xy);
  if(d<best.d)best={a,b,position,d};
 }
 return best;
}
export function walkPath(start,end){
 const s=closest(start),e=closest(end);
 if(s.a===e.a&&s.b===e.b)return [s.position,e.position];
 const points={...nodes,start:s.position,end:e.position};
 const edges=[...roads,['start',s.a],['start',s.b],['end',e.a],['end',e.b]];
 const costs={start:0},prev={},queue=new Set(Object.keys(points));
 while(queue.size){
  const u=[...queue].reduce((a,b)=>(costs[a]??Infinity)<=(costs[b]??Infinity)?a:b);
  if(u==='end')break;
  queue.delete(u);
  for(const [a,b] of edges){
   const v=u===a?b:u===b?a:null;if(!v||!queue.has(v))continue;
   const c=costs[u]+dist(points[u],points[v]);if(c<(costs[v]??Infinity)){costs[v]=c;prev[v]=u;}
  }
 }
 const path=[e.position];for(let n='end';prev[n];){n=prev[n];path.unshift(points[n]);}
 return path.filter((v,i,a)=>!i||dist(v,a[i-1])>.001);
}

export function layoutSnapshot(p){
 const t=ensureTown(p);
 return {lots:{...t.lots},rooms:{...t.rooms},facing:{...t.facing}};
}
export function restoreLayout(p,snapshot){
 if(!snapshot)return false;
 const t=ensureTown(p);
 t.lots={...snapshot.lots};t.rooms={...snapshot.rooms};t.facing={...snapshot.facing};
 mirror(p);return true;
}
