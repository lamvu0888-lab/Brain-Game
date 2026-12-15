import {missions} from './catalog.js';

// The map indexes the real activities and the stamps read existing completion
// records. No duplicate unlocks, reward account or second progress database.
export const districts=[
 ['Happy Farm','orchard',0xe4704a,['apple','array','plant','animal','pattern']],
 ['Harbor','harbor',0x2681bf,['penguin','boxes','tower','float','treasure']],
 ['Story Castle','castle',0x9c53ab,['birthdaybook','gardenbook','reefbook','marsbook','bakerybook']],
 ['Village','village',0x00816a,['supplies','cookie','pizza','shop','check']],
 ['Station','station',0xb84553,['clock','sentence','robot','bridge']],
 ['Science Lab','laboratory',0x327989,['circuit','magnet','water','shadow','weather']],
 ['Word Woods','forest',0x468b4c,['hunt','word','story','nonfiction','vocab']],
 ['Galaxy Base','space',0x4d54ac,['rocket','space','fossil']],
 ['Art Studio','workshop',0xc17421,['difference','shape','mosaic','memory']]
];
export const jobs={
 chef:['Chef','bakery','cookie','pizza','shop','bakerybook'],
 grower:['Farmer','greenhouse','apple','plant','array','weather'],
 vet:['Animal doctor','market','animal','penguin','nonfiction'],
 ranger:['Park ranger','teal','hunt','weather','gardenbook'],
 sailor:['Marine biologist','pier','penguin','float','reefbook'],
 scientist:['Scientist','greenhouse','water','magnet','shadow','fossil'],
 architect:['Architect','oliver','bridge','tower','shape','mosaic','pattern'],
 pilot:['Space pilot','coral','space','rocket','marsbook'],
 engineer:['Engineer','leo','robot','circuit','clock','boxes'],
 detective:['Detective','plum','vocab','treasure','difference','birthdaybook'],
 reader:['Storyteller','library','word','sentence','story','memory'],
 trader:['Shopkeeper','market','shop','supplies','check']
};
export const festival=['apple','cookie','shop','bridge','circuit','bakerybook','check'];
const gold=0xffbf3f,navy=0x24405b,cream=0xffecb9;
function medal(s,o,x,y,z,r,c=gold){
 const g=s.group(o,x,y,z);
 const path=new s.T.Shape();
 for(let i=0;i<10;i++){
  const ang=i*Math.PI/5,d=(i%2?.51:1)*r;
  path[i?'lineTo':'moveTo'](-Math.sin(ang)*d,Math.cos(ang)*d);
 }
 path.closePath();
 const m=new s.T.Mesh(new s.T.ExtrudeGeometry(path,{depth:r*.16,bevelThickness:.067*r,bevelSize:.07*r,bevelSegments:2}),new s.T.MeshStandardMaterial({color:c,emissive:0x642405,roughness:.34}));
 m.castShadow=true;g.add(m);return g;
}
function house(s,g,c,i){
 const peak=i===2;
 s.cyl(g,0,.22,0,.78,.69,.29,0xd9944e,10);
 s.cyl(g,0,.38,0,.79,.79,.088,i===7?0x8a8ecd:i===1?0xffd288:0x92bd55,12);
 s.box(g,0,.65,0,.77,.49,.56,cream,.044);
 s.box(g,0,.61,.29,.17,.35,.033,navy,.028);
 for(const d of [-1,1]){
  s.box(g,.252*d,.68,.29,.135,.166,.038,0x4aaeb7,.02);
  if(peak){
   s.cyl(g,d*.39,.77,.078,.126,.136,.724,0xffd3ae);
   s.cyl(g,d*.39,1.24,.078,.01,.191,.37,c);
  }else{
   s.cyl(g,d*.537,.58,-.18,.036,.053,.32,0x8e532a,8);
   s.ball(g,d*.537,.834,-.18,.144,.25,.151,d===-1?0x337455:0x66a533);
  }
 }
 if(i===7||i===5){
   s.ball(g,0,.882,0,.431,.311,.342,c);
   s.rod(g,0,1,0,.281,1.37,0,.032,cream);s.ball(g,.281,1.37,0,.067,.067,.067,gold);
 }else{
   s.cyl(g,0,1,0,0,.64,.36,c,4).rotation.y=.7854;
   s.box(g,.19,1.13,-.15,.108,.32,.122,0xcc785a);
 }
}
const cleared=(p,id)=>Object.values(p.records||{}).some(r=>r.id===id&&r.total>0);
export function mapScene(stage,p,visit,trip){
 function islands(){
  stage.draw(s=>{
   s.view(7.35,1,.52,.13);s.theme('harbor');
   s.tell('Pick a place or try a job.');
   const count=Object.keys(missions).filter(id=>cleared(p,id)).length;
   s.note(count+' of 41 adventures explored');
   s.box(null,0,.03,.04,7.13,.115,5.77,0x299bb9,.05);
   districts.forEach(([name,place,color,list],i)=>{
    const x=(i%3-1)*2.17,z=(Math.floor(i/3)-1)*1.79-.1;
    const g=s.group(null,x,0,z);house(s,g,color,i);
    s.label(g,name,0,.38,.65,1.99,.496,'#fff3d5','#1a3b47');
    if(list.every(id=>cleared(p,id)))medal(s,g,.51,1.21,.21,.192);
    s.tap(g,()=>desk(name,place,list,'teal'),name);
    if(!s.reduced)s.tick(t=>g.position.y=.018*Math.sin(t*2.8+i));
   });
   s.action('Try a job',()=>careers(0),true);
   s.action(p.route?'Resume adventure':'Village festival',trip);
  });
 }
 function careers(page){
  const all=Object.values(jobs);
  stage.draw(s=>{
   s.theme('village');s.view(7.26,.48,.99,.09);s.tell('Choose who to work with today.');
   all.slice(page*3,page*3+3).forEach(([name,role,...list],i)=>{
    const g=s.group(null,(i-1)*2.15,0,0);
    s.cyl(g,0,.098,0,.86,.937,.196,0x298475);
    s.person(g,0,.19,0,role,1.32,'wave');
    s.label(g,name,0,.481,.676,2.1,.592);
    if(list.every(id=>cleared(p,id)))medal(s,g,.48,2.311,0,.2);
    s.tap(g,()=>desk(name,districts.find(a=>a[3].includes(list[0]))[1],list,role,()=>careers(page)),name);
   });
   s.action('Previous',()=>careers((page+3)%4));s.action('More jobs',()=>careers((page+1)%4),true);
   s.action('Map',islands);
  });
 }
 function desk(name,place,ids,role,back=islands){
  stage.draw(s=>{
   s.theme(place);s.view(7.28,.78,.97,.08);s.tell(name+' · Choose a mission');
   s.person(null,-2.42,0,-.68,role,1.46,'wave');s.blob(null,-2.42,-.68,.78);
   s.pet(null,-2.24,0,.85,1.23);
   ids.forEach((id,i)=>{
    const g=s.group(null,.704,1.88-i*.35,-1.68+i*.87);
    s.box(g,0,0,0,4.58,.266,.69,cleared(p,id)?0x31865c:0x236984,.07);
    s.label(g,missions[id].title,.17,.124,.175,4.003,.639);
    if(cleared(p,id))medal(s,g,-1.989,.17,.29,.205);
    else s.ball(g,-1.99,.126,.185,.082,.082,.082,gold);
    s.tap(g,()=>visit(id),missions[id].title);
   });
   s.action('Back',back);s.action('Map',islands,true);
  });
 }
 islands();
}
export function rewardScene(stage,p,r,main,festivalDone){
 const theme=districts.find(a=>a[3].includes(r.id))?.[1]||'garden';
 const group=Object.values(jobs).find(([,role,...ids])=>ids.includes(r.id));
 const friend=group?.[1]||'teal';
 const a=main.querySelector('.award'),line=main.querySelector('.completion p');
 const buttons=['continue-mission','visit-store'].map(id=>main.querySelector('#'+id)).filter(Boolean);
 stage.draw(s=>{
  s.theme(festivalDone?'village':theme);s.view(6.46,.36,1.31);
  s.tell(line.textContent);s.note('').append(a);
  const g=s.group(null,0,0,0);
  s.cyl(g,0,.119,0,1.93,2,.225,navy,30);
  s.cyl(g,0,.232,0,1.925,1.929,.084,0xffb635,30);
  s.person(g,-1.136,.278,-.047,friend,1.25,'happy');
  s.pet(g,1.23,.278,.31,1.407);s.blob(g,0,0,1);
  s.cyl(g,0,.53,0,.38,.556,.511,0xbd7727);
  s.cyl(g,0,.825,0,.46,.41,.117,gold);
  const star=medal(s,g,0,1.514,.12,.67);
  if(!s.reduced){
   s.tick(t=>{star.rotation.y=Math.sin(2.3*t)*.93;star.position.y=1.611+.103*Math.sin(t*3)});
   s.burst(0,1.41,0);
  }
  s.tap(star,()=>{s.burst(0,1.34,.142);s.ctx.sound('tap')},'Shower of stars');
  if(festivalDone){
   for(const d of [-1,1]){
    s.person(g,2.37*d,0,-.34,d===1?'leo':'hana',1.02,'happy');
    for(let j=0;j<7;j++){
     const x=d*(.24+j*.42),y=2.61+x*x*.072;
     s.rod(g,x,y+.147,-.5,x,y,-.5,.015,navy);
     s.ball(g,x,y,-.5,.115,.134,.115,[gold,0xe35458,0x41edbd][j%3]);
    }
   }
  }
  if(r.reward?.unlocks?.length){const div=main.ownerDocument.createElement('div');div.textContent='Unlocked '+r.reward.unlocks.join(', ');s.panel.append(div)}
  for(const btn of buttons){
   if(btn.id==='continue-mission')btn.classList.add('sun');
   s.action(btn.textContent,()=>{}).replaceWith(btn);
  }
 });
}
