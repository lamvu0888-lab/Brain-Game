import {scienceLab} from './science-3d.js';
import {dragTo} from './touch5.js';
import {fieldLab} from './field-labs.js';
import {labOrder, phase, planets, growth, shadowWidth} from './science-model.mjs';
import {labIllustration, planetPic} from './science-art.js';

const habitats=['Reef','Forest','Desert'];
const safe = value => String(value).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const button=(action,label,opts={})=>'<button type="button" class="lab-button'+(opts.strong?' lab-primary':'')+'" data-lab-action="'+action+'"'+(opts.value!==undefined?' data-value="'+safe(opts.value)+'"':'')+(opts.disabled?' disabled':'')+'>'+label+'</button>';
const options=(action,items)=>'<div class="lab-options">'+items.map(value=>button(action,safe(value),{value})).join('')+'</div>';
const divider = '<span class="lab-separator" aria-hidden="true">·</span>';
const seedShuffle=(arr,seed)=> {
  const a=arr.slice();let h=(Number(seed)>>>0)||563;
  for(let i=a.length-1;i>0;i--){ h=(Math.imul(h,1664525)+1013904223)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]; }
  return a;
};
function lesson(kind,o){
 switch(kind){
 case 'animal':return {title:'Wildlife ferry',question:'Which habitat would suit this '+o.animal+'?',choices:habitats,expected:o.home,hint:'Look for the place with the food and shelter this animal needs.',success:o.species,goal:'Help the '+o.animal+' reach its habitat and find a meal.'};
 case 'water':return {title:'Water observatory',question:'At '+o.target+' °C, what state will pure water reach at sea level?',choices:['Ice','Liquid','Water vapor'],expected:o.result,hint:'Ice melts as it warms. At sea level, pure water boils at 100 °C.',success:'At '+o.target+' °C the modeled water is '+o.result.toLowerCase()+'. Its state changes when it gains or loses enough heat.',goal:'Set the water bath to '+o.target+' °C and record the result.'};
 case 'magnet':return {title:'Magnet bench',question:'Will a magnet pull this '+o.name.toLowerCase()+' toward it?',choices:['It will move','It will stay'],expected:o.pull?'It will move':'It will stay',hint:'An ordinary magnet attracts materials such as iron. Metal objects can behave differently.',success:o.name+(o.pull?' is attracted to the magnet. It contains iron.':' stays still. This sample is not attracted enough to move.'),goal:'Bring the magnet close to the '+o.name.toLowerCase()+' and observe.'};
 case 'float':return {title:'Harbor test tank',question:'If you release the '+o.name.toLowerCase()+' in fresh water, what will it do?',choices:['Float','Sink'],expected:o.floats?'Float':'Sink',hint:'Think about how heavy the material is for its size.',success:o.name+(o.floats?' floats because its average density is lower than that of fresh water.':' sinks because its average density is greater than that of fresh water.'),goal:'Release the '+o.name.toLowerCase()+' into the tank and watch where it rests.'};
 case 'plant':return {title:'Sunbeam nursery',question:'Two similar seedlings start together. Which will grow more with enough '+o.factor+'?',choices:['The supplied tray','The deprived tray','The same amount'],expected:'The supplied tray',hint:'Keep the soil and plant type the same. Change only '+o.factor+'.',success:'The seedling with enough '+o.factor+' grew more. Changing one condition at a time made the comparison useful.',goal:'Plant two seedlings, supply the control tray with '+o.factor+', and compare them for three model days.'};
 case 'shadow':return {title:'Shadow theater',question:'A lamp and screen stay still. Slide the puppet '+(o.target==='Larger'?'toward the lamp':'toward the screen')+'. What happens to its shadow?',choices:['Larger','Smaller'],expected:o.target,hint:'Near a small light source, the puppet blocks a wider cone of light.',success:'With the lamp and screen fixed, the shadow gets larger as the puppet moves toward the lamp. It gets smaller as the puppet moves toward the screen.',goal:'Make the shadow '+o.target.toLowerCase()+' than the starting shadow.'};
 case 'circuit':return {title:'Firefly circuit',question:'The lighthouse circuit has a gap. Which bridge could carry current?',choices:[o.wire,'wooden stick'],expected:o.wire,hint:'Current needs an unbroken conducting path back to the battery.',success:'The lamp lights when the conductor and closed switch make a complete path from one battery terminal to the other.',goal:'Bridge the gap and close the switch to light the model lighthouse.'};
 default:return {title:'Star ferry',question:'Which planet on this route is nearest to the Sun?',choices:o.route,expected:o.route[0],hint:'From the Sun outward: '+planets.join(', ')+'.',success:'Your ferry visited '+o.route.join(', then ')+'. The route follows their orbits outward from the Sun.',goal:'Build a route from the Sun outward, one planet at a time.'};
 }
}
function makeLab(kind,ctx){
 const o=labOrder(kind,ctx.grade,ctx.level,ctx.seed), l=lesson(kind,o);
 const s={stage:0,prediction:'',message:'',day:0,temp:15,distance:kind==='shadow'?220:0,planets:[],...ctx.draft};
 let claimed=false, swipe=null;
 const root=ctx.root;
 const commit=()=>ctx.save({...s,planets:[...s.planets]});
 const fail=(message)=>{s.message=message;commit();render();ctx.mistake(message)};
 const remember=(message)=>{s.message=message;commit();render()};
 const speak=message=>{if(ctx.say)ctx.say(message)};
 const observe=(message)=>{
  if(s.prediction!==l.expected)ctx.mistake('Your observation changed your first idea. Let’s note what you found.');
  s.stage=2;s.message=message;commit();render();speak(message);
 };
 const sound=t=>ctx.sound?.(t);
 function choicePrediction(value){
  if(!l.choices.includes(value))return;
  s.prediction=value;s.stage=1;s.message='';commit();render();speak(l.goal);
 }
 function setComparison(){
  const message=s.twin?'Second model run: supply both trays for three days and both measure '+growth(3,true)+' cm.':'Original run: the deprived tray measures '+growth(3,false)+' cm and the control '+growth(3,true)+' cm.';
  s.message=message;commit();render();speak(message);
 }
 function submit(){
  if(kind==='water'){
   if(s.temp!==o.target)return fail('The thermometer reads '+s.temp+' °C. Aim for '+o.target+' °C.');
   observe('At '+o.target+' °C you observed '+phase(s.temp).toLowerCase()+'.');return;
  }
  if(kind==='magnet'){
   if(s.distance<75)return remember('Move the magnet closer so the gap is small enough to test.');
   observe(o.pull?'The sample moved toward the magnet.':'The magnet approached. The sample stayed on its mark.');return;
  }
  if(kind==='shadow'){
   if(o.target==='Larger'?s.distance>=200:s.distance<=240)return fail('Try moving the puppet farther '+(o.target==='Larger'?'toward the lamp.':'toward the screen.'));
   observe('The shadow changed from '+shadowWidth(220)+' to '+shadowWidth(s.distance)+' model units.');return;
  }
  if(kind==='circuit'){
   if(!s.joined || !s.switched)return fail(!s.joined?'The lamp stayed dark. Try a bridge that conducts electricity.':'The bridge is in place. Close the switch to complete the path.');
   observe('The lamp glowed when the switch closed the conducting path.');return;
  }
 }
 function act(action,v){
  if(claimed)return;
  if(action==='predict'&&s.stage===0)return choicePrediction(v);
  if(action==='log'&&s.stage===2){claimed=true;ctx.complete(l.success);return}
  if(action==='compare'&&s.stage===2&&kind==='plant'){
   s.twin=!s.twin;
   setComparison();
   return;
  }
  if(s.stage!==1)return;
  if(action==='test')return submit();
  if(action==='home'&&kind==='animal'){
   if(v!==o.home)return fail('This habitat is missing something the '+o.animal+' needs. Try another landing.');
   s.home=v;sound('collect');return remember('The ferry reached the '+v.toLowerCase()+'. Find a meal the animal can eat.');
  }
  if(action==='meal'&&s.home){
   if(v!==o.food)return fail('Try a food that this '+o.animal+' naturally eats.');
   s.food=v;return observe('Your '+o.animal+' has a home in the '+o.home.toLowerCase()+' and a meal of '+v.toLowerCase()+'.');
  }
  if(action==='plant'&&kind==='plant'){s.planted=true;sound('collect');return remember('Two similar seedlings are planted. Set up their growing conditions.')}
  if(action==='supply'&&kind==='plant'&&s.planted){s.supplied=true;sound('collect');return remember('Only the control has enough '+o.factor+'. Advance the model by a day.')}
  if(action==='day'&&s.supplied&&s.day<3){
   s.day++;sound('collect');
   if(s.day===3)return observe('Day 3: the deprived tray measures '+growth(3,false)+' cm and the control measures '+growth(3,true)+' cm.');
   return remember('Day '+s.day+': compare the stems and leaves.');
  }
  if(action==='release'&&kind==='float'){s.tested=true;sound('collect');return observe('The '+o.name.toLowerCase()+' '+(o.floats?'floated at the surface.':'settled on the bottom.'))}
  if(action==='bridge'&&kind==='circuit'){
   s.material=v;s.joined=v===o.wire;
   sound('collect');return remember('The '+v+' is across the gap. Try the switch.');
  }
  if(action==='switch'&&kind==='circuit'){
   s.switched=!s.switched;sound('collect');return remember(s.switched?(s.joined?'The lamp is glowing!':'The lamp stayed dark.'):'The switch is open.');
  }
  if(action==='planet'&&kind==='space'){
   if(v!==o.route[s.planets.length])return fail('That orbit is farther out. Look for the nearest remaining planet.');
   s.planets.push(v);sound('collect');
   if(s.planets.length===o.route.length)return observe('The ferry reached its outermost stop, '+v+'.');
   return remember(v+' plotted. Find the next orbit.');
  }
 }
 const stageCaption=()=>s.stage===0?'Make a prediction':s.stage===1?'Run your investigation':'In your notebook';
 function dial(key,min,max,step,label,value,unit,ends){
  return '<div class="lab-dial"><label>'+label+' <output class="lab-value">'+value+unit+'</output></label><input type="range" aria-label="'+safe(label)+'" data-lab-dial="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"><div class="lab-ends"><span>'+ends[0]+'</span><span>'+ends[1]+'</span></div></div>';
 }
 const meals=()=>seedShuffle(['Seagrass','Insects','Beetles'].filter(a=>a===o.food).concat(o.food==='Seagrass'?['Pine cones','Grass seeds']:['Seagrass','Acorns']),ctx.seed);
 function controls(){
  if(s.stage===0)return options('predict',seedShuffle(l.choices,ctx.seed));
  if(s.stage===2)return '<div class="lab-options">'+(kind==='plant'?button('compare',s.twin?'Restore original trial':'Try supplying both trays'):'')+button('log','Save discovery',{strong:true})+'</div>';
  switch(kind){
  case 'animal':return s.home?options('meal',meals()):options('home',habitats);
  case 'plant':return '<div class="lab-options">'+button('plant','Plant both seedlings',{disabled:s.planted})+button('supply',o.factor==='water'?'Water the control':'Light the control',{disabled:!s.planted||s.supplied})+button('day','Grow one day',{strong:true,disabled:!s.supplied})+'</div><div class="lab-measure">Day '+s.day+' / 3'+divider+'Deprived '+growth(s.day,false)+' cm'+divider+'Control '+growth(s.day,true)+' cm</div>';
  case 'water':return dial('temp',-20,120,5,'Water bath',s.temp,' °C',['Cool','Heat'])+button('test','Record this temperature',{strong:true});
  case 'magnet':return dial('distance',0,100,1,'Magnet position',s.distance,'',['Far away','Close to sample'])+button('test','Record observation',{strong:true});
  case 'float':return button('release','Release the '+o.name.toLowerCase(),{strong:true});
  case 'shadow':return dial('distance',120,330,10,'Distance from lamp',s.distance,'',['Near lamp','Near screen'])+button('test','Record shadow',{strong:true});
  case 'circuit':return options('bridge',[o.wire,'wooden stick'])+'<div class="lab-options">'+button('switch',s.switched?'Open switch':'Close switch')+button('test','Check lamp',{strong:true})+'</div>';
  default:return '<div class="lab-planet-tray">'+seedShuffle(o.route,ctx.seed+5).map(n=>button('planet','<svg viewBox="-38 -27 76 57" aria-hidden="true">'+planetPic(planets.indexOf(n))+'</svg>'+n,{value:n,disabled:s.planets.includes(n)})).join('')+'</div>';
  }
 }
 function illustration(){
  return labIllustration(kind,o,{...s,phase:phase(s.temp)},l.title);
 }
 function render(){
   const tryAgain=s.prediction!==l.expected;
   const extra=kind==='water'?'Pure water at sea level, after its temperature settles.':kind==='shadow'?'Small light source. The screen stays fixed.':kind==='space'?'Planet sizes and orbit spacing are illustrated.':kind==='plant'?'Model seedlings share the same soil and starting height. Actual growth varies.':'';
   root.innerHTML='<section class="bq-lab" data-lab="'+kind+'"><div class="lab-status"><span>'+stageCaption()+'</span><div aria-label="Stage '+(s.stage+1)+' of 3"><i class="on"></i><i class="'+(s.stage>0?'on':'')+'"></i><i class="'+(s.stage>1?'on':'')+'"></i></div></div><div class="lab-picture">'+illustration()+'</div><div class="lab-copy"><h3>'+safe(s.stage===0?l.question:s.stage===1?l.goal:s.message)+'</h3>'+
    (s.stage===2?'<p>'+safe(l.success)+'</p><p class="lab-note">'+(tryAgain?'Your evidence changed your first prediction. Scientists do that too.':'Your observation matched your prediction.')+'</p>':'')+controls()+
    (s.stage===1&&s.message?'<p role="status" class="lab-note">'+safe(s.message)+'</p>':'')+
    (extra?'<p class="lab-model">'+extra+'</p>':'')+'</div></section>';
   stage();
 }
 function stage(){
   ctx.stage?.draw(view=>scienceLab(view,kind,s,o,l,{
     act,choices:seedShuffle(l.choices,ctx.seed),meals:meals(),route:kind==='space'?seedShuffle(o.route,ctx.seed+5):[],
     dial(value){
       const slider=root.querySelector('.lab-dial input');if(!slider)return;
       slider.value=String(value);adjust({target:slider});
     }
   }));
 }
 function handle(e){const target=e.target.closest('[data-lab-action]');if(target&&root.contains(target))act(target.dataset.labAction,target.dataset.value)}
 function adjust(e){
  const slider=e.target;if(!slider.dataset.labDial||s.stage!==1)return;
  const key=slider.dataset.labDial;s[key]=Number(slider.value);
  root.querySelector('.lab-value').textContent=s[key]+(key==='temp'?' °C':'');
  root.querySelector('.lab-picture').innerHTML=illustration();commit();stage();
 }
 function position(e){
  const svg=root.querySelector('.lab-illustration'),point=svg?.createSVGPoint(),transform=svg?.getScreenCTM();
  if(!point||!transform)return null;
  point.x=e.clientX;point.y=e.clientY;return point.matrixTransform(transform.inverse());
 }
 function startDrag(e){
  const handle=e.target.closest('[data-lab-drag]');
  if(!handle||s.stage!==1)return;
  swipe={id:e.pointerId,kind:handle.dataset.labDrag};
  root.setPointerCapture?.(e.pointerId);e.preventDefault();
 }
 function drag(e){
  if(!swipe||e.pointerId!==swipe.id)return;
  const pos=position(e);if(!pos)return;
  if(swipe.kind==='animal'){
   const target=root.querySelector('[data-lab-drag="animal"]');
   if(target){root.querySelector('[data-lab-animal]')?.setAttribute('transform','translate('+(pos.x-360)+' '+(pos.y-217)+')');}
  }else{
   const slider=root.querySelector('.lab-dial input');if(!slider)return;
   let val=swipe.kind==='water'?Math.round((-20+140*((209-pos.y)/130))/5)*5:
     swipe.kind==='shadow'?Math.round((pos.x-111)/10)*10:Math.round((pos.x-181)/2.25);
   slider.value=String(Math.max(+slider.min,Math.min(+slider.max,val)));adjust({target:slider});
  }
 }
 function endDrag(e){
  if(!swipe||swipe.id!==e.pointerId)return;
  const moving=swipe.kind;swipe=null;
  if(root.hasPointerCapture?.(e.pointerId))root.releasePointerCapture(e.pointerId);
  if(e.type==='pointercancel'){render();return}
  if(moving==='animal'){
   const pos=position(e);
   if(pos&&pos.y>=88&&pos.y<=199){const idx=Math.round((pos.x-150)/209);
    if(idx>=0&&idx<3&&Math.abs(pos.x-(150+idx*209))<72){act('home',habitats[idx]);return}}
   render();
  }
 }
 const detach=dragTo(root,{source:'[data-lab-action="plant"],[data-lab-action="supply"],[data-lab-action="release"],[data-lab-action="bridge"]',
   target:'[data-lab-land]',accept:(el,t)=>el.dataset.labAction===t.dataset.labLand,drop:el=>{sound('experiment');act(el.dataset.labAction,el.dataset.value)}});
 const listeners={click:handle,input:adjust,pointerdown:startDrag,pointermove:drag,pointerup:endDrag,pointercancel:endDrag};
 for(const [event,fn] of Object.entries(listeners))root.addEventListener(event,fn);
 ctx.hint(()=>l.hint);render();
 if(ctx.stage)speak(s.stage===0?l.question:s.stage===1?l.goal:s.message);
 return ()=>{detach();for(const [event,fn] of Object.entries(listeners))root.removeEventListener(event,fn)};

}
export const scienceGames=Object.fromEntries(['plant','animal','water','magnet','float','shadow','circuit','space'].map(k=>[k,ctx=>makeLab(k,ctx)]));

scienceGames.fossil=ctx=>fieldLab('fossil',ctx);
scienceGames.weather=ctx=>fieldLab('weather',ctx);
