import {recordings, fragments} from './audio-bank5.js';
import {pizzaRecordings} from './pizza-audio.mjs';
import {museumRecordings} from './fossil-chapter-data.mjs';

export const audioDefaults = Object.freeze({master:85, narration:100, musicLevel:36, effects:82,
  rate:1, voiceName:'', auto:true, characters:true, reactions:true, environment:true, browserVoice:false});
export function audioOptions(raw={}) {
  const result={...audioDefaults};
  for(const key of Object.keys(result)){
    const v=raw?.[key];
    if(typeof result[key]==='boolean' && typeof v==='boolean')result[key]=v;
    if(typeof result[key]==='number' && Number.isFinite(v))
      result[key]=key==='rate'?Math.max(.65,Math.min(1.35,v)):Math.max(0,Math.min(100,v));
  }
  result.voiceName=typeof raw?.voiceName==='string'?raw.voiceName.slice(0,180):'';
  return result;
}
const directory=new URL('./assets/sound5/',import.meta.url);
const style={narrator:[.94,1],guide:[.97,1.06],child:[.99,1.13],keeper:[.92,.94],elder:[.89,.92],shopkeeper:[.97,.98],pet:[1,1.16]};
const effects=new Set(['tap','success','collect','retry','build','feed','water','brush','bath','fetch','step','door','purchase','cook','pizza-pickup','pizza-place','pizza-reward','experiment','bird','wind',...['puppy','kitten','fox','panda','rabbit','dino','dragon','penguin','owl','tiger','unicorn','robot'].map(id=>'pet-'+id)]);
const path=id=>new URL(id+'.mp3',directory).href;
export const islandPlaylist=Object.freeze([
  'music-sunny-harbor','music-bakery-bounce','music-lantern-library','music-meadow-parade'
]);
export function makeMusicQueue(random=Math.random){
  let remaining=[],previous;
  return ()=>{
    if(!remaining.length){
      remaining=[...islandPlaylist];
      for(let i=remaining.length-1;i>0;i--){
        const j=Math.floor(random()*(i+1));
        [remaining[i],remaining[j]]=[remaining[j],remaining[i]];
      }
      if(remaining[0]===previous)[remaining[0],remaining[1]]=[remaining[1],remaining[0]];
    }
    return previous=remaining.shift();
  };
}

export function makeAudio(profile){
  const speech=window.speechSynthesis;
  const channels={};
  const status={music:'idle',effects:'idle',narration:'idle',asset:'none yet',error:''};
  const buffers=new Map(),rewardBuffers=new WeakMap();
  let rewardNode,rewardGain,rewardTicket=0,rewardPending=false;
  let musicLocation='',musicTrack='';
  const nextMusic=makeMusicQueue();
  let ac,active=false,resuming,resumeAt=0,primed=false,ticket=0,utterance,last='',watchdog,held=false,duck=false;
  let sequence=null,visibilityPaused=false,testMusic=false,testTimer,cacheVersion='awaiting service worker';
  const opts=()=>audioOptions(profile().audio5);
  const voices=()=>Array.from(speech?.getVoices?.()||[]).filter(v=>/^en(?:[-_]|$)/i.test(v.lang));
  const local=()=>voices().filter(v=>v.localService);
  const changed=()=>{
    const speaking=['speaking','playing','offline math voice'].includes(status.narration)&&!held&&!document.hidden;
    document.body?.classList.toggle('companion-speaking',speaking);
    document.dispatchEvent(new CustomEvent('bq:audio-status',{detail:{asset:status.asset,effects:status.effects}}))
  };
  const report=(source,e)=>{status.error=source+' · '+(e?.message||e?.name||e);changed()};
  function volume(name){
    const s=opts();return s.master/100*(name==='music'?s.musicLevel*(duck ? .23 : 1):s[name])/100;
  }
  function mix(transition=false){
    for(const [name,c] of Object.entries(channels)){
      const v=volume(name);c.el.volume=c.gain?1:v;
      const param=c.gain?.gain;
      if(!param){c.el.muted=v===0;continue}
      c.el.muted=false;
      if(c.targetGain===v)continue;
      c.targetGain=v;
      const at=ac?.currentTime;
      if(Number.isFinite(at))param.cancelScheduledValues?.(at);
      if(name==='music'&&transition&&v>0&&Number.isFinite(at)&&param.setTargetAtTime){
        param.setTargetAtTime(v,at,duck ? .045 : .12);
      }else param.value=v;
    }
    if(utterance)utterance.volume=volume('narration');
    if(sequence?.gain)sequence.gain.gain.value=volume('narration');
    if(rewardGain)rewardGain.gain.value=volume('effects');
  }
  function duckMusic(value){if(duck===value)return;duck=value;mix(true)}
  function channel(name){
    if(channels[name])return channels[name];
    const el=new Audio();el.preload='auto';el.setAttribute('playsinline','');el.loop=false;
    const c=channels[name]={el,revision:0,ready:false,id:'',gain:null};
    el.addEventListener('ended',()=>{
      status[name]='finished';
      if(name==='narration')duckMusic(false);
      if(name==='music'&&c.id===musicTrack&&el.ended){
        musicTrack='';
        ambience();
      }
      changed();
    });
    el.addEventListener('error',()=>{if(!c.id)return;status[name]='error';report(c.id,'media error '+(el.error?.code||'unknown'));if(name==='narration')duckMusic(false)});
    mix();return c;
  }
  function route(c){
    if(!ac||ac.state!=='running'||c.gain)return;
    try{const g=ac.createGain();ac.createMediaElementSource(c.el).connect(g);g.connect(ac.destination);c.gain=g;c.targetGain=undefined;mix()}
    catch(e){report('Audio mixing',e)}
  }
  function halt(name){
    const c=channels[name];if(c){c.revision++;c.el.pause();c.id='';}
    status[name]='idle';
  }
  function play(name,id,{rate=1,onFailure,resume=false}={}){
    if(document.hidden)return;
    const c=channel(name),revision=++c.revision;route(c);
    if(!resume||c.id!==id)c.el.src=path(id);
    c.id=id;c.el.playbackRate=rate;
    status[name]='loading';mix();
    const failed=e=>{if(c.revision!==revision)return;status[name]='blocked';if(name==='narration')duckMusic(false);report(id,e);onFailure?.()};
    try{Promise.resolve(c.el.play()).then(()=>{
      if(c.revision!==revision)return;c.ready=true;status[name]='playing';status.asset=id;changed();
    }).catch(failed)}
    catch(e){failed(e)}
  }
  // A pause keeps the chosen song and its offset. Navigating, returning to a
  // visible page or changing a volume setting must not redraw from the queue.
  function pauseMusic(){
    const c=channels.music,wasIdle=status.music==='idle';
    if(c){c.revision++;c.el.pause()}
    status.music='idle';
    if(!wasIdle)changed();
  }
  function ambience(){
    if(!active||document.hidden||(!profile().music&&!testMusic)){pauseMusic();return}
    if(!musicTrack)musicTrack=nextMusic();
    const c=channels.music;
    if(c?.id===musicTrack&&!c.el.paused)return;
    play('music',musicTrack,{resume:true});
  }
  function location(place){
    musicLocation=place||'';
    if(musicLocation==='bakery'&&profile().sfx&&ac)rewardBuffer(ac).catch(()=>{});
    ambience();
  }
  function rewardBuffer(context){
    if(!rewardBuffers.has(context)){
      rewardBuffers.set(context,fetch(path('pizza-reward')).then(response=>{
        if(!response.ok)throw Error('Reward recording returned '+response.status);
        return response.arrayBuffer();
      }).then(data=>context.decodeAudioData(data)).catch(error=>{
        rewardBuffers.delete(context);throw error;
      }));
    }
    return rewardBuffers.get(context);
  }
  function cancelReward(){
    rewardTicket++;rewardPending=false;
    if(rewardNode){rewardNode.onended=null;rewardNode.stop();rewardNode.disconnect();rewardNode=null}
    rewardGain?.disconnect();rewardGain=null;
  }
  function reward(){
    if(ac?.state!=='running'||!ac.decodeAudioData){play('effects','pizza-reward');return}
    const context=ac,serial=++rewardTicket;rewardPending=true;halt('effects');
    rewardBuffer(context).then(buffer=>{
      if(serial!==rewardTicket)return;
      if(context.state!=='running')throw Error('Reward audio is suspended');
      const source=context.createBufferSource(),gain=context.createGain();
      source.buffer=buffer;source.connect(gain);gain.connect(context.destination);gain.gain.value=volume('effects');
      source.onended=()=>{
        if(source!==rewardNode)return;
        source.disconnect();gain.disconnect();rewardNode=rewardGain=null;
        status.effects='finished';changed();
      };
      source.start();rewardPending=false;rewardNode=source;rewardGain=gain;
      status.effects='playing';status.asset='pizza-reward';changed();
    }).catch(()=>{
      if(serial!==rewardTicket)return;
      rewardPending=false;play('effects','pizza-reward');
    });
  }
  function activate(){
    if(document.hidden)return;
    active=true;
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){report('Audio session',e)}
    const A=window.AudioContext||window.webkitAudioContext;
    try{if(A&&(!ac||ac.state==='closed')){ac=new A();ac.onstatechange=changed}
      if(ac&&ac.state!=='running'&&(!resuming||performance.now()-resumeAt>1200)){
        resumeAt=performance.now();
        resuming=Promise.resolve(ac.resume()).then(()=>{if(ac.state!=='running')report('Audio context',ac.state);else Object.values(channels).forEach(route)})
          .catch(e=>report('Audio activation',e)).finally(()=>{resuming=null;changed()});
      }
    }catch(e){report('Audio activation',e)}
    // Prime the same HTML elements used later, synchronously inside the gesture.
    if(!primed){primed=true;
      for(const name of ['music','effects','narration']){
        const c=channel(name);if(c.ready||c.id)continue;
        c.el.src=path('quiet');c.el.loop=false;const rev=++c.revision;
        Promise.resolve(c.el.play()).then(()=>{c.ready=true;if(c.revision===rev)c.el.pause()})
          .catch(e=>{if(c.revision===rev){primed=false;report('Enable '+name,e)}});
      }
    }
    ambience();changed();
  }
  for(const type of ['click','touchend','keydown'])document.addEventListener(type,()=>{
    if(!active||!primed||ac&&ac.state!=='running'||profile().music&&channels.music?.el.paused)activate();
  },{capture:true,passive:true});
  function sound(kind='tap',force=false){
    let id=String(kind).replace(/^pet:/,'pet-');if(id==='complete')id='success';
    if(!effects.has(id))id='tap';
    const s=opts();if(!active||(!force&&!profile().sfx)||document.hidden||id.startsWith('pet-')&&!s.reactions||['wind','bird','step','door'].includes(id)&&!s.environment)return;
    if(!force&&(rewardPending||rewardNode||channels.effects?.id==='pizza-reward'&&['loading','playing'].includes(status.effects)))return;
    if(force)cancelReward();
    if(id==='pizza-reward'){reward();return}
    play('effects',id);
  }
  function stopSequence(){
    if(!sequence)return;
    sequence.source?.stop();sequence.gain?.disconnect();sequence=null;
  }
  function cancel(){
    ticket++;clearTimeout(watchdog);utterance=null;held=false;stopSequence();halt('narration');
    speech?.cancel();duckMusic(false);changed();
  }
  function mathPieces(text){
    const parts=text.split(/(\d+)/).map(s=>/^\d+$/.test(s)?String(Number(s)):s.trim()).filter(s=>s&&/[\w¢]/.test(s));
    return parts.length&&parts.every(p=>Object.hasOwn(fragments,p))?parts:null;
  }
  async function mathAudio(parts,serial){
    if(resuming)await Promise.race([resuming,new Promise(resolve=>setTimeout(resolve,800))]);
    if(serial!==ticket)return;
    if(!ac||ac.state!=='running')throw Error('Tap Enable Audio to activate the math voice');
    const context=ac;
    if(!buffers.has(context))buffers.set(context,fetch(path('math-phrases')).then(r=>{
      if(!r.ok)throw Error('Math recording returned '+r.status);return r.arrayBuffer()
    }).then(data=>context.decodeAudioData(data)).catch(e=>{buffers.delete(context);throw e}));
    const buf=await buffers.get(context);if(serial!==ticket)return;
    const gain=context.createGain();gain.connect(context.destination);
    const seq=sequence={gain,index:0,source:null};mix();
    function next(){
      if(serial!==ticket||sequence!==seq||held)return;
      if(seq.index===parts.length){stopSequence();status.narration='finished';duckMusic(false);changed();return}
      const [offset,duration]=fragments[parts[seq.index++]],src=context.createBufferSource();
      seq.source=src;src.buffer=buf;src.playbackRate.value=opts().rate;src.connect(gain);
      src.onended=()=>{src.disconnect();if(seq.source===src){seq.source=null;next()}};
      src.start(0,offset,duration);
    }
    seq.next=next;status.narration='offline math voice';status.asset='math-phrases';duckMusic(true);next();changed();
  }
  function say(text,onBoundary,role='narrator',request={}){
    cancel();last=String(text||'');const serial=ticket,s=opts();
    if(!active||!last||(!profile().voice&&!request.test)||document.hidden)return;
    const museumClip=Object.hasOwn(museumRecordings,last)?museumRecordings[last]:null;
    const directClip=Object.hasOwn(pizzaRecordings,last)?pizzaRecordings[last]:museumClip;
    const clip=museumClip||(Object.hasOwn(recordings,last)?recordings[last]:(role==='pet'?'greeting':null)),parts=mathPieces(last);
    function fallback(){
      if(serial!==ticket)return;
      clearTimeout(watchdog);
      if(clip){duckMusic(true);play('narration',clip,{rate:s.rate});return}
      if(parts){mathAudio(parts,serial).catch(e=>{if(serial===ticket){status.narration='unavailable';duckMusic(false);report('Math voice',e)}});return}
      status.narration='unavailable';duckMusic(false);report('Narration','Install an English device voice, or enable the browser voice in Parents.');
    }
    if(request.preferRecording&&!onBoundary&&directClip){
      duckMusic(true);
      play('narration',directClip,{rate:s.rate,onFailure:()=>{
        if(serial===ticket)say(last,undefined,role,{...request,preferRecording:false});
      }});
      return;
    }
    const available=local(),voice=available.find(v=>v.name===s.voiceName)||available[0];
    if(!voice&&(clip||parts||!s.browserVoice)||!speech||!window.SpeechSynthesisUtterance){fallback();return}
    const safeText=voice?last:[profile().name,profile().petName,profile().arrival?.name,profile().arrival?.petName,...Object.values(profile().petCare?.names||{})].filter(Boolean)
      .reduce((t,n)=>t.replaceAll(String(n),'friend'),last);
    const u=new window.SpeechSynthesisUtterance(safeText);utterance=u;if(voice)u.voice=voice;
    u.lang=voice?.lang||'en-US';const [rate,pitch]=style[s.characters?role:'narrator']||style.guide;
    u.rate=rate*s.rate;u.pitch=pitch;u.volume=volume('narration');status.narration='starting';duckMusic(true);
    const failed=e=>{if(utterance!==u)return;utterance=null;clearTimeout(watchdog);report('Speech',e?.error||e);speech.cancel();fallback()};
    u.onstart=()=>{if(utterance===u){clearTimeout(watchdog);status.narration='speaking';changed()}};
    u.onboundary=e=>{if(utterance===u&&e.name==='word')onBoundary?.(e.charIndex,e.charLength||safeText.slice(e.charIndex).match(/^\S+/)?.[0]?.length||1)};
    u.onend=()=>{if(utterance===u){clearTimeout(watchdog);utterance=null;status.narration='finished';duckMusic(false);changed()}};
    u.onerror=failed;watchdog=setTimeout(()=>{if(utterance===u&&!held&&!speech.speaking)failed('Voice did not start')},2500);
    try{speech.speak(u)}catch(e){failed(e)}
  }
  function pause(){
    if(sequence){const seq=sequence;held=!held;if(held&&seq.source){const src=seq.source;seq.source=null;seq.index--;src.stop()}else if(!held)seq.next();changed();return held}
    if(utterance&&speech){if(speech.paused){speech.resume();held=false}else if(speech.speaking){speech.pause();held=true}changed();return held}
    const c=channels.narration;if(!c?.id||c.el.ended)return false;
    if(c.el.paused){held=false;c.el.play().catch(e=>report('Resume narration',e));changed();return false}c.el.pause();held=true;changed();return true;
  }
  function stop({keepLocation=false,keepReward=false,keepMusic=false}={}){
    cancel();clearTimeout(testTimer);testMusic=false;
    if(!keepLocation)musicLocation='';
    if(!keepReward){cancelReward();halt('effects')}
    else if(!rewardPending&&!rewardNode&&channels.effects?.id!=='pizza-reward')halt('effects');
    if(!keepMusic||!profile().music)pauseMusic();
    last='';
  }
  function recover(){if(active&&!document.hidden){if(ac&&ac.state!=='running')ac.resume().catch(e=>report('Resume audio',e));ambience()}}
  document.addEventListener('visibilitychange',()=>{if(document.hidden){visibilityPaused=true;stop({keepLocation:true})}else if(visibilityPaused){visibilityPaused=false;recover()}});
  window.addEventListener('pageshow',recover);speech?.addEventListener?.('voiceschanged',()=>{changed();if(active&&!document.hidden&&last&&status.narration==='unavailable'&&local().length)say(last)});
  navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.type==='BQ_VERSION'){cacheVersion=e.data.version;changed()}});
  const version=()=>navigator.serviceWorker?.controller?.postMessage({type:'BQ_VERSION'});
  version();navigator.serviceWorker?.addEventListener('controllerchange',version);
  return {activate,say,cancel,sound,ambience,location,stop,pause,mix,voices:local,
    replay:()=>last&&say(last),hasVoice:()=>true,
    testMusic(){testMusic=true;activate();clearTimeout(testTimer);testTimer=setTimeout(()=>{testMusic=false;ambience()},5000)},
    restart(){stop();for(const c of Object.values(channels)){c.el.removeAttribute('src');c.el.load()}Object.keys(channels).forEach(k=>delete channels[k]);if(ac){buffers.delete(ac);ac.close().catch(e=>report('Restart',e))}ac=null;resuming=null;primed=false;activate()},
    diagnostics(){const listed=voices();return {...status,musicTrack:channels.music?.id||'none yet',context:ac?.state||'not started',activation:navigator.userActivation?.hasBeenActive??active,
      support:(window.AudioContext||window.webkitAudioContext?'Web Audio':'HTML media')+(speech?' + speech synthesis':''),voices:listed.length,
      selected:local().find(v=>v.name===opts().voiceName)?.name||local()[0]?.name||'Bundled recordings',cacheVersion}}
  };
}
