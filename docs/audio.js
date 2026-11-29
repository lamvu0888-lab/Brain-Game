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
 function sound(kind='tap'){if(!profile().sfx)return;
   const notes=kind==='success'||kind==='complete'?[523.25,659.25,783.99]:kind==='retry'?[329.63,293.66]:kind==='build'?[196,293.66,392]:kind==='collect'?[587.33,783.99]:[440];
   notes.forEach((n,i)=>tone(n,.16,.055,i*.085,kind==='build'?'triangle':'sine'));
 }
 function cancel(){if(speech){speech.cancel()}utterance=null;stopped=true}
 function say(text,onBoundary){
   cancel();last=String(text||'');if(!unlocked||!last||!profile().voice||!speech||!window.SpeechSynthesisUtterance||document.hidden)return;
   const u=new SpeechSynthesisUtterance(last);
   u.lang='en-US';u.rate=.89;u.pitch=1.07;
   const voices=speech.getVoices?.()||[],voice=voices.find(v=>v.localService&&v.lang==='en-US');if(voice)u.voice=voice;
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
 return {say,cancel,sound,stop,ambience,location(name){place=name;ambience()},replay(){if(last)say(last)},pause(){if(!speech)return false;if(speech.paused){speech.resume();return false}if(speech.speaking){speech.pause();return true}return false}};
}
