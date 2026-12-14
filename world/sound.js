// Brain Quest 7. Audio loads only after a gesture. Only packaged audio and
// voices identified as local are used, even when a connection is available.
import {tale,checks} from './rules.mjs';

const tracks={market:'music-bakery-bounce',pier:'music-sunny-harbor',town:'music-sunny-harbor',home:'island-waltz',greenhouse:'music-meadow-parade',
  library:'music-lantern-library',bakery:'music-bakery-bounce'};
const effects=new Set('tap success collect retry build feed water brush bath fetch step door purchase cook pizza-pickup pizza-place pizza-reward experiment bird wind pet-puppy'.split(' '));
const clips=new Map([['Hello, explorer! I am ready to play.','sound5/greeting'],
  ...tale.map((s,i)=>[s,'sound7/sun-'+(i+1)]),
  ...checks.map((q,i)=>[q.ask,'sound7/ask-'+(i+1)])]);
const path=id=>'./assets/'+id+'.mp3';
const clamp=x=>Math.max(-1,Math.min(1,x));
export function soundscape(){
  let ac,master,music,stream,streamPan,air,track,spoken,utterance;
  let active=false,dead=false,area='town',speechVersion=0,trackVersion=0,epoch=0;
  let stepAt=0,birdAt=0,wetAt=0,lastGain=-1,watchdog;
  const synth=window.speechSynthesis;
  const pool=new Map(),fx=new Set(),lastCue=new Map();
  function level(node,value,s=.08){
    if(node)node.gain.setTargetAtTime(value,ac.currentTime,s);
  }
  function bus(out,v){
    const node=ac.createGain();node.gain.value=v;node.connect(out);return node;
  }
  function pan(out,p=0){
    if(!ac.createStereoPanner)return out;
    const lr=ac.createStereoPanner();lr.pan.value=p;lr.connect(out);return lr;
  }
  function duck(on){level(music,on?.055:.27,on?.045:.23)}
  function stop(node){if(node)try{node.stop()}catch{}}
  function sample(id,cache=true){
    if(pool.has(id))return pool.get(id);
    const job=fetch(path(id)).then(r=>{
      if(!r.ok)throw Error('Audio unavailable');
      return r.arrayBuffer();
    }).then(v=>ac.decodeAudioData(v)).catch(e=>{pool.delete(id);throw e});
    if(cache)pool.set(id,job);
    return job;
  }
  function start(buffer,out,volume,rate=1,loop=false,onEnd=()=>{}){
    const src=ac.createBufferSource(),v=bus(out,volume);
    src.buffer=buffer;src.loop=loop;src.playbackRate.value=rate;
    src.connect(v);src.onended=()=>{src.disconnect();v.disconnect();onEnd(src)};
    src.start();return src;
  }
  function atmosphere(){
    // A filtered, looping field of water and leaf noise. Proximity and pan
    // follow the player on the XZ plane, with short smoothing to avoid clicks.
    const noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);
    const samples=noise.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=2*Math.random()-1;
    const bed=(out,freq)=>{
      const filter=ac.createBiquadFilter();filter.type='bandpass';
      filter.frequency.value=freq;filter.Q.value=.82;filter.connect(out);
      start(noise,filter,1,1,true);
    };
    streamPan=pan(master);stream=bus(streamPan,0);air=bus(master,0);
    bed(stream,1180);bed(air,225);
  }
  async function theme(){
    const v=++trackVersion;
    stop(track);track=null;
    if(!active||!ac)return;
    try{
      // A single decoded music buffer stays resident. Discard stale loads.
      const data=await sample('sound5/'+tracks[area],false);
      if(v===trackVersion&&active)track=start(data,music,1,1,true);
    }catch{/* A missing track does not block sound effects. */}
  }
  function location(id){
    if(!Object.hasOwn(tracks,id)||area===id)return;
    area=id;lastGain=-1;quiet();level(stream,0);level(air,0);theme();
  }
  function quiet(){
    ++speechVersion;
    clearTimeout(watchdog);
    if(utterance){utterance=null;synth?.cancel()}
    stop(spoken);spoken=null;duck(false);
  }
  function play(id,p=0){
    if(!active||!ac||document.hidden||!effects.has(id))return;
    const t=ac.currentTime;
    if(t-(lastCue.get(id)??-5)<(id==='step'?.21:.075))return;
    lastCue.set(id,t);
    const token=epoch;
    sample('sound5/'+id).then(buffer=>{
      if(token!==epoch||document.hidden||ac.currentTime-t>1.3)return;
      if(fx.size>=6){const first=fx.values().next().value;fx.delete(first);stop(first)}
      const gain={step:.21,brush:.39,bird:.16,water:.32,'pet-puppy':.5}[id]??.68;
      const pitch=(id==='step'?(area==='town'?1.06:.8):1)*(.96+Math.random()*.08);
      const out=p?pan(master,p):master;
      fx.add(start(buffer,out,gain,pitch,false,src=>{fx.delete(src);if(out!==master)out.disconnect()}));
    }).catch(()=>{});
  }
  function say(text,role='guide'){
    if(!active||document.hidden||!text)return;
    quiet();const version=speechVersion;
    const finish=()=>{if(version===speechVersion){clearTimeout(watchdog);spoken=utterance=null;duck(false)}};
    const clip=clips.get(text);
    const archived=()=>{
      if(version!==speechVersion)return;
      if(!clip||!ac){finish();return}
      sample(clip,false).then(buffer=>{
        if(version===speechVersion)spoken=start(buffer,master,.98,1,false,finish);
      }).catch(finish);
    };
    duck(true);
    watchdog=setTimeout(()=>{if(version===speechVersion)quiet()},Math.max(12000,text.length*160));
    const voices=Array.from(synth?.getVoices?.()||[]).filter(v=>v.localService&&/^en([-_]|$)/i.test(v.lang));
    // Keep the same storyteller for all six pages. Use the offline voice
    // bank if no local English speech service can start.
    if(!voices.length||!window.SpeechSynthesisUtterance){archived();return}
    try{
      const u=new SpeechSynthesisUtterance(String(text).replaceAll('×',' times ').replaceAll('÷',' divided by ').replaceAll('=',' equals '));
      const voice=clip||area==='library'?0:area==='bakery'?1:area==='greenhouse'?2:0;
      u.voice=voices[voice%voices.length];u.lang=u.voice.lang;
      u.pitch=role==='pet'?1.2:area==='bakery'?.94:area==='greenhouse'?1.08:1;
      u.rate=.91;u.volume=.88;
      u.onend=finish;u.onerror=archived;
      utterance=u;synth.speak(u);
    }catch{archived()}
  }
  function enable(on){
    if(dead)return;
    if(!on){
      active=false;quiet();++epoch;
      fx.forEach(stop);fx.clear();level(master,0);
      ac?.suspend().catch(()=>{});return;
    }
    const already=active;active=true;
    try{
      if(!ac){
        const Context=window.AudioContext||window.webkitAudioContext;
        if(!Context)return;
        ac=new Context();master=bus(ac.destination,.76);music=bus(master,.27);atmosphere();
      }
      ac.resume().catch(()=>{});level(master,.76);
      if(!already&&!track)theme();
    }catch{/* Text and visual feedback stay available. */}
  }
  function update(pos,walking){
    if(!active||!ac||document.hidden)return;
    const time=ac.currentTime;
    if(walking&&time>=stepAt){stepAt=time+.39;play('step')}
    if(area!=='town')return;
    const d=Math.hypot(pos.x,pos.z),gain=1/(1+d*d*.086);
    if(Math.abs(gain-lastGain)>.005){
      level(stream,gain*.135);level(air,.044);lastGain=gain;
    }
    if(streamPan.pan&&time>=wetAt){
      wetAt=time+.1;
      streamPan.pan.setTargetAtTime(clamp(-pos.x/5)*.67,time,.1);
    }
    if(time>=birdAt){birdAt=time+6+Math.random()*9;play('bird',Math.random()*1.5-.75)}
  }
  function visibility(){
    if(document.hidden){quiet();ac?.suspend().catch(()=>{})}
    else if(active)ac?.resume().catch(()=>{});
  }
  document.addEventListener('visibilitychange',visibility);
  function dispose(){
    if(dead)return;
    document.removeEventListener('visibilitychange',visibility);
    enable(false);dead=true;++trackVersion;stop(track);pool.clear();ac?.close().catch(()=>{});
  }
  return {enable,say,play,location,update,dispose,quiet};
}
