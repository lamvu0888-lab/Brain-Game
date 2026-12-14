// Original, offline effects. Render to short mono buffers on first play so
// even the fishing reel with its many ratchet teeth uses a single voice.
const cache=new WeakMap();
const seconds={jump:.32,land:.24,swoosh:.83,wake:1.12,splash:.61,bite:.57,cast:.58,reel:.84,bark:.31};
const tau=Math.PI*2;

function synth(ac,id){
 const rate=24000;
 const buffer=ac.createBuffer(1,Math.ceil(rate*seconds[id]),rate);
 const samples=buffer.getChannelData(0);
 // Each layer has a soft attack and a quadratic release. Frequency glides
 // are integrated into phase to keep both high and low notes continuous.
 function layer(start,duration,attack,gain,wave){
   const first=Math.round(rate*start),count=Math.min(samples.length-first,Math.round(duration*rate));
   const rise=Math.max(1,Math.round(rate*attack));
   for(let i=0;i<count;i++){
     const fade=i<rise?i/rise:((count-1-i)/(count-1-rise))**2;
     samples[first+i]+=gain*fade*wave(i/count);
   }
 }
 function note(start,duration,from,to,gain,attack=.006){
   let phase=0;
   layer(start,duration,attack,gain,t=>{
     phase+=tau/rate*(from+(to-from)*t);
     return Math.sin(phase);
   });
 }
 // Two low-pass filters driven by the same noise isolate a soft band.
 function rustle(start,duration,attack,low,high,gain){
   let a=0,b=0;
   const l=1-Math.exp(-tau*low/rate),h=1-Math.exp(-tau*high/rate);
   layer(start,duration,attack,gain,()=>{
     const x=2*Math.random()-1;
     a+=l*(x-a);b+=h*(x-b);
     return b-a;
   });
 }
 function bubbles(start,duration,count,gain){
   for(let i=0;i<count;i++){
     const pitch=420+Math.random()*930;
     const delay=start+duration*(i+.5*Math.random())/count;
     note(delay,.046+Math.random()*.055,pitch,pitch*1.83,gain*(1-.66*i/count),.003);
   }
 }
 switch(id){
   case 'jump':
     rustle(0,.15,.017,250,2650,.22);
     note(0,.115,151,87,.095);
     note(.022,.29,304,815,.145,.038);
     note(.041,.18,650,1280,.027,.026);
     break;
   case 'land':
     // A muted heel and toe impact with a short gravel scuff.
     note(0,.205,172,64,.157);
     note(.046,.158,213,103,.085);
     rustle(0,.15,.008,110,1240,.31);
     rustle(.038,.19,.034,950,4600,.105);
     break;
   case 'swoosh':
     rustle(0,.81,.285,115,980,.33);
     rustle(.103,.61,.265,770,3550,.15);
     note(.15,.55,514,232,.04,.155);
     break;
   case 'wake':
     rustle(0,1.12,.28,160,970,.155);
     rustle(.19,.91,.32,625,3300,.096);
     bubbles(.17,.74,16,.016);
     break;
   case 'splash':
     note(0,.158,238,518,.162);
     rustle(0,.41,.024,175,1490,.41);
     rustle(.036,.49,.072,880,5070,.172);
     bubbles(.029,.48,15,.077);
     break;
   case 'bite':
     // A small tug followed by a two-note bell above the water sound.
     note(0,.132,301,653,.109);
     for(const [start,hz] of [[.032,784],[.158,1046.5]]){
       note(start,.399,hz,hz,.139);
       note(start,.185,hz*2.01,hz*2,.033);
     }
     break;
   case 'cast':
     rustle(0,.413,.078,341,2640,.275);
     rustle(.057,.48,.146,1080,4260,.118);
     note(.021,.308,1220,489,.048,.049);
     note(0,.061,549,152,.099,.002);
     break;
   case 'reel':
     rustle(0,.84,.28,413,1920,.14);
     for(let i=0;i<19;i++){
       const t=i/19,click=.79*t*(1.34-.34*t);
       note(click,.062,1190+i*23,705+i*8,i%3===0?.13:.076,.002);
       rustle(click,.044,.002,720,3540,.27);
     }
     break;
   case 'bark':{
     let phase=0;
     // One short, upward puppy yip with a breathy attack.
     rustle(0,.136,.017,385,2480,.226);
     layer(.007,.286,.047,.151,t=>{
       const pitch=322+198*Math.sin(t*Math.PI*1.49)+9*Math.sin(t*38);
       phase+=tau/rate*pitch;
       return Math.sin(phase)+.37*Math.sin(phase*2)+.21*Math.sin(phase*3);
     });
   }
 }
 return buffer;
}

export function foley(ac,destination,id){
 if(!Object.hasOwn(seconds,id))return false;
 if(!cache.has(ac))cache.set(ac,new Map());
 const bank=cache.get(ac);
 if(!bank.has(id))bank.set(id,synth(ac,id));
 const source=ac.createBufferSource();
 source.buffer=bank.get(id);
 source.playbackRate.value=id==='bite'?1:.959+Math.random()*.082;
 source.connect(destination);
 source.onended=()=>source.disconnect();
 source.start();
 return true;
}
