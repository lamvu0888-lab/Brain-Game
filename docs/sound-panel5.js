import {audioDefaults,audioOptions} from './audio.js';
import {escapeText as esc} from './icons.js';

export function mountSoundPanel(root,profile,audio,save){
  if(!root||!audio)return;
  const sliders={master:'Master volume',narration:'Narration volume',musicLevel:'Music volume',effects:'Effect volume',rate:'Reading speed'};
  const switches={auto:'Automatic narration',characters:'Character voices',reactions:'Pet reactions',environment:'Environmental sounds',browserVoice:'Allow the device’s default voice (may use an online service)'};
  function draw(){
    const s=audioOptions(profile.audio5);
    root.innerHTML='<div class="sound-sliders">'+Object.entries(sliders).map(([k,label])=>
      '<label>'+label+' <output>'+s[k]+(k==='rate'?'×':'%')+'</output><input data-level="'+k+'" type="range" '+(k==='rate'?'min=".65" max="1.35" step=".05"':'min="0" max="100"')+' value="'+s[k]+'"></label>').join('')+'</div>'+
      '<label>Device voice <select data-local-voice><option value="">Automatic selection</option></select></label>'+
      Object.entries(switches).map(([k,label])=>'<label class="sound-choice"><input data-audio-option="'+k+'" type="checkbox" '+(s[k]?'checked':'')+'> '+label+'</label>').join('')+
      '<div class="sound-tests">'+Object.entries({enable:'Enable Audio',voice:'Test Voice',music:'Test Music',effects:'Test Sound Effects',restart:'Restart Audio Engine',defaults:'Restore Default Audio Settings'}).map(([k,v])=>'<button type="button" data-audio-test="'+k+'">'+v+'</button>').join('')+'</div><dl class="sound-diagnostics"></dl>';
    summary();
    root.querySelectorAll('[data-level]').forEach(input=>input.oninput=()=>{
      const k=input.dataset.level;profile.audio5={...audioOptions(profile.audio5),[k]:Number(input.value)};
      input.previousElementSibling.value=input.value+(k==='rate'?'×':'%');audio.mix();save()
    });
    root.querySelectorAll('[data-audio-option]').forEach(input=>input.onchange=()=>{
      profile.audio5={...audioOptions(profile.audio5),[input.dataset.audioOption]:input.checked};save()
    });
    root.querySelector('[data-local-voice]').onchange=e=>{profile.audio5={...audioOptions(profile.audio5),voiceName:e.target.value};save()};
    root.querySelectorAll('[data-audio-test]').forEach(b=>b.onclick=()=>{
      const k=b.dataset.audioTest;audio.activate();
      if(k==='enable'){profile.voice=true;profile.sfx=true;profile.soundChoice5='enabled';save();audio.sound('collect')}
      if(k==='voice')audio.say('Welcome to Adventure Island. Can you hear me?',null,'guide',{test:true});
      if(k==='music')audio.testMusic();if(k==='effects')audio.sound('success',true);if(k==='restart')audio.restart();
      if(k==='defaults'){profile.audio5={...audioDefaults};Object.assign(profile,{voice:true,sfx:true,music:false});audio.stop();audio.mix();save();draw()}
      for(const [key,val] of Object.entries({voice:profile.voice,music:profile.music,sfx:profile.sfx})){
        const toggle=root.closest('details')?.querySelector('[data-setting="'+key+'"]');if(toggle){toggle.checked=val;toggle.setAttribute('aria-pressed',String(val))}
      }
      summary()
    });
  }
  function summary(){
    const list=root.querySelector('dl');if(!list)return;
    const d=audio.diagnostics(),rows={'Game version':'5.0.0','Offline cache':d.cacheVersion,'Browser support':d.support,'User activation':d.activation?'yes':'waiting','Audio context':d.context,'English voices':d.voices,'Voice':d.selected,'Narration':d.narration,'Music':d.music,'Music track':d.musicTrack,'Effects':d.effects,'Last sound loaded':d.asset,'Last playback error':d.error||'None'};
    list.innerHTML=Object.entries(rows).map(([k,v])=>'<dt>'+k+'</dt><dd>'+esc(String(v))+'</dd>').join('');
    const select=root.querySelector('[data-local-voice]');
    const opts=audio.voices().map(v=>v.name);
    if(select.length!==opts.length+1||opts.some((v,i)=>v!==select.options[i+1]?.value)){
      select.length=1;for(const name of opts)select.add(new Option(name,name));select.value=audioOptions(profile.audio5).voiceName
    }
  }
  draw();document.addEventListener('bq:audio-status',summary);
  return ()=>document.removeEventListener('bq:audio-status',summary);
}
