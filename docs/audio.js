// All music and effects are synthesized locally. A gesture unlocks audio on iOS.
const palettes = {bakery:[392,494,587,494],harbor:[293.66,349.23,440,392],greenhouse:[329.63,392,493.88,392],castle:[349.23,440,523.25,440],workshop:[261.63,329.63,392,523.25],orchard:[293.66,369.99,440,369.99],market:[349.23,440,523.25,587.33]};
export function makeAudio(profile){
 let ac,unlocked=false,last='',utterance=null,musicTimer,seq=0,place='orchard',stopped=true;
 const speech=window.speechSynthesis;
 function awake(){unlocked=true; if(!ac){const A=window.AudioContext||window.webkitAudioContext;try{if(A)ac=new A()}catch{}}if(ac?.state==='suspended')ac.resume().catch(()=>{});ambience()}
 document.addEventListener('pointerdown',awake,{passive:true,once:true});document.addEventListener('keydown',awake,{once:true});
 function tone(freq,length,gain,delay=0,type='sine'){
   if(!ac || ac.state!=='running'||document.hidden)return;
   const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
   o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+length);
   o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+length+.02);o.onended=()=>{o.disconnect();g.disconnect()};
 }
 const petNotes={puppy:[392,523],kitten:[622,440,349],fox:[554,659],panda:[220,294],rabbit:[784,988],dino:[185,247],dragon:[262,330,440],penguin:[494,587],owl:[392,311],tiger:[220,262,196],unicorn:[784,988,1175],robot:[440,659,880]};
 function sound(kind='tap'){if(!profile().sfx)return;
   const species=String(kind).replace(/^pet[-:]/,'');
   if(petNotes[species]){petNotes[species].forEach((note,i)=>tone(note,.16,.035,i*.10,species==='robot'?'triangle':'sine'));return;}
   const notes=kind==='success'||kind==='complete'?[523.25,659.25,783.99]:kind==='retry'?[329.63,293.66]:kind==='build'?[196,293.66,392]:kind==='collect'?[587.33,783.99]:[440];
   notes.forEach((n,i)=>tone(n,.16,.055,i*.085,kind==='build'?'triangle':'sine'));
 }
 function cancel(){if(speech){speech.cancel()}utterance=null;stopped=true}
 const voices=()=>Array.from(speech?.getVoices?.()||[]).filter(v=>v.localService===true&&/^en(?:[-_]|$)/i.test(v.lang));
 const voiceStyle={narrator:[0,.89,1.02],guide:[1,.91,1.12],child:[1,.94,1.19],keeper:[2,.85,.93],elder:[2,.85,.93],shopkeeper:[2,.90,.95],pet:[1,.97,1.24]};
 function say(text,onBoundary,role='narrator'){
   cancel();last=String(text||'');if(!unlocked||!last||!profile().voice||!speech||!window.SpeechSynthesisUtterance||document.hidden)return;
   const u=new SpeechSynthesisUtterance(last);
   const available=voices();if(!available.length)return;
   const [index,rate,pitch]=voiceStyle[role]||voiceStyle[role==='character'?'child':'guide'];
   u.voice=available[index%available.length];u.lang=u.voice.lang;u.rate=rate;u.pitch=pitch;
   u.onboundary=e=>{if(utterance===u && e.name==='word')onBoundary?.(e.charIndex,e.charLength||last.slice(e.charIndex).match(/^\S+/)?.[0]?.length||1)};
   u.onend=u.onerror=()=>{if(utterance===u){utterance=null;stopped=true}};
   utterance=u;stopped=false;try{speech.speak(u)}catch{cancel()}
 }
 function ambience(){clearInterval(musicTimer);if(!unlocked||!profile().music||document.hidden)return;
   const notes=palettes[place]||palettes.orchard;
   musicTimer=setInterval(()=>{if(profile().music&&stopped)tone(notes[seq++%notes.length],1.2,.039)},1400);
 }
 function stop(){cancel();clearInterval(musicTimer);last=''}
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();ac?.suspend?.().catch(()=>{})}else if(unlocked){if(ac?.state==='suspended')ac.resume().catch(()=>{});ambience()}});
 return {hasVoice:()=>voices().length>0,say,cancel,sound,stop,ambience,location(name){place=name;ambience()},replay(){if(last)say(last)},pause(){if(!speech)return false;if(speech.paused){speech.resume();return false}if(speech.speaking){speech.pause();return true}return false}};
}
