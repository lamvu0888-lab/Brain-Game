import test from 'node:test';
import assert from 'node:assert/strict';
import {setImmediate as flush} from 'node:timers/promises';
import {makeAudio} from '../docs/audio.js';
import {performances} from '../docs/voices10.js';

const [story,[bank,begin,end]]=Object.entries(performances).find(([line,[,a,b]])=>a>0&&b-a>4&&line.split(/\s+/).length>=8);

// Drive Web Audio time manually so tests can verify exact offsets independent of
// real-time playback or OS voice availability.
function setup(t){
  const profile={voice:true,music:true,audio5:{rate:1.25}},sources=[],spoken=[],fetched=[];
  const local=name=>({name,lang:'en-US',localService:true});
  const speechSynthesis={
    getVoices:()=>[local('Whisper'),local('Reader'),local('Ava (Enhanced)'),{...local('Premium'),localService:false}],
    speak(u){spoken.push(u);this.speaking=true;u.onstart()},
    cancel(){this.speaking=false;this.paused=false},
    pause(){this.paused=true},resume(){this.paused=false}
  };
  class Audio extends EventTarget{
    setAttribute(){}
    play(){this.paused=false;return Promise.resolve()}
    pause(){this.paused=true}
  }
  const context={
    currentTime:0,state:'running',
    createGain:()=>({gain:{},connect(){},disconnect(){}}),
    createMediaElementSource:()=>({connect(gain){context.music=gain.gain}}),
    decodeAudioData:async()=>({duration:end+10}),
    createBufferSource(){
      const node={playbackRate:{},start(...args){this.args=args;sources.push(this)},
        connect(gain){this.gain=gain.gain},disconnect(){this.detached=true},stop(){this.stopped=true}};
      return node;
    }
  };
  const window=Object.assign(new EventTarget(),{speechSynthesis,SpeechSynthesisUtterance:class{constructor(text){this.text=text}},
    AudioContext:class{constructor(){return context}}});
  const fetch=async url=>{fetched.push(url);return {ok:true,arrayBuffer:async()=>new ArrayBuffer(1)}};
  for(const [key,value] of Object.entries({Audio,window,document:new EventTarget(),fetch})){
    const previous=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true,writable:true});
    t.after(()=>{if(previous)Object.defineProperty(globalThis,key,previous);else delete globalThis[key]});
  }
  const audio=makeAudio(()=>profile);
  audio.activate();
  return {audio,profile,context,sources,spoken,fetched};
}

test('Classic performs a normalized line, follows the audio clock, pauses, resumes and restores music',async t=>{
  const {audio,profile,context,sources,spoken,fetched}=setup(t);
  const text='  '+story.replace(/ /g,'   '),words=[];
  const full=context.music.value;
  audio.say(text,(at,len)=>words.push(text.slice(at,at+len)));
  await flush();
  assert.deepEqual(fetched,[bank]);assert.equal(spoken.length,0);
  assert.deepEqual(sources[0].args,[0,begin,end-begin]);
  assert.equal(sources[0].playbackRate.value,1.25);
  assert.deepEqual(words,[story.split(/\s+/)[0]]);
  assert.ok(context.music.value<full);
  profile.audio5.narration=0;audio.mix();
  assert.equal(sources[0].gain.value,0);
  context.currentTime=.8;
  assert.equal(audio.pause(),true);
  assert.ok(sources[0].stopped&&sources[0].detached);
  assert.equal(context.music.value,full);
  context.currentTime=25;
  assert.equal(audio.pause(),false);
  assert.deepEqual(sources[1].args,[0,begin+1,end-begin-1]);
  assert.ok(words.length>=2);
  assert.ok(context.music.value<full);
  sources[1].onended();
  assert.equal(context.music.value,full);
  assert.equal(audio.diagnostics().narration,'finished');
  audio.stop();
});

test('Pausing during decoding and cancelling before playback cannot leak speech',async t=>{
  const {audio,sources,spoken}=setup(t);
  audio.say(story);
  assert.equal(audio.pause(),true);
  await flush();
  assert.equal(sources.length,0);
  audio.pause();assert.equal(sources.length,1);
  audio.say(story);
  audio.stop();await flush();
  assert.ok(sources[0].stopped);
  assert.equal(sources.length,1);
  assert.equal(spoken.length,0);
  assert.equal(audio.diagnostics().narration,'idle');
});

test('Explicit local voices override takes and decode errors fall back to ranked device speech',async t=>{
  const {audio,profile,context,sources,spoken,fetched}=setup(t);
  profile.audio5.voiceName='Reader';
  audio.say(story);
  assert.equal(spoken[0].voice.name,'Reader');
  assert.equal(fetched.length,0);
  delete profile.audio5.voiceName;
  context.decodeAudioData=async()=>{throw Error('bank unavailable')};
  audio.say(story);await flush();
  assert.equal(spoken[1].voice.name,'Ava (Enhanced)');
  assert.equal(spoken[1].text,story);
  assert.equal(sources.length,0);
  audio.say('Count these 27 stars.');
  audio.say('That was wonderful!');
  assert.ok(spoken[3].pitch>spoken[2].pitch&&spoken[3].rate>spoken[2].rate);
  profile.voice=false;
  audio.say(story);await flush();
  assert.equal(fetched.length,1);
  assert.equal(spoken.length,4);
  audio.stop();
});
