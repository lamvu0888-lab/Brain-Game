"""Rebuild the offline audio assets with NumPy, Flite (via FFmpeg) and LAME."""
import json
import re
import subprocess
import tempfile
import wave
from pathlib import Path
import numpy as np

root = Path(__file__).resolve().parents[1]
dest = root / 'docs/assets/sound5'
dest.mkdir(exist_ok=True)
rate = 22050
rng = np.random.default_rng(16)

def encode(name, samples, bitrate='48k'):
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(rate),'-ac','1','-i','-','-codec:a','libmp3lame','-b:a',bitrate,str(dest/(name+'.mp3'))],input=np.clip(samples,-.95,.95).astype('<f4').tobytes(),check=True)

def note(freq,duration,slide=0,hiss=0,soft=False):
    t=np.arange(round(duration*rate))/rate
    phase=2*np.pi*(freq*t+slide*t*t/(2*duration))
    attack=np.minimum(1,t/.015)
    env=attack*np.minimum(1,(duration-t)/.035)*np.exp(-t/(duration*.46))
    return (.72*np.sin(phase)+(.14 if soft else .24)*np.sin(2*phase)+hiss*rng.uniform(-1,1,len(t)))*env*.64

def tune(notes,length=.18,slide=0,hiss=0):
    return np.concatenate([note(n,length,slide,hiss) for n in notes])

cues={'tap':([640],.10,-120,0),'collect':([587,880],.16,70,0),'success':([523,659,784,1046],.19,10,0),
'retry':([523,440],.21,-20,0),'build':([150,210,310],.16,-50,.35),'feed':([155,180,155],.12,-90,.5),
'water':([430,650,510],.15,360,.12),'brush':([135,150],.22,60,.7),'bath':([390,620,520,740],.13,400,.1),
'fetch':([530,710],.16,-280,.2),'step':([130,155],.13,-60,.4),'door':([215,180],.22,-80,.35),
'purchase':([659,988,1318],.14,20,0),'cook':([220,390,330],.12,300,.5),'experiment':([311,466,622],.16,140,.1),
'bird':([1600,2040],.10,500,0),'wind':([100,110],.4,20,.6)}
animals={'puppy':(390,-220),'kitten':(630,-350),'fox':(780,-170),'panda':(190,-60),'rabbit':(950,-80),'dino':(145,-85),'dragon':(180,-110),'penguin':(530,160),'owl':(380,-100),'tiger':(155,-85),'unicorn':(880,200),'robot':(420,420)}
for animal,(base,slide) in animals.items():
    cues['pet-'+animal]=([base,base*1.14],.22,slide,.18 if base<480 else .04)
for key,(ns,d,s,h) in cues.items(): encode(key,tune(ns,d,s,h))
# A seamless eight-bar music-box waltz.
beat=.46
music=np.zeros(round(48*beat*rate))
for i,m in enumerate([72,76,79,76,74,71,72,76,81,79,76,74,72,69,72,76,74,71,67,71,74,71,69,67]*2):
    at=round(i*beat*rate)
    for pitch,amp in [(m,.42),([48,53,57,55][i//6%4],.23 if i%3==0 else .08)]:
        snd=note(440*2**((pitch-69)/12),beat*1.8,soft=True)*amp
        np.add.at(music,(at+np.arange(len(snd)))%len(music),snd)
encode('island-waltz',music,'64k')
encode('quiet',np.zeros(int(rate*.12)))
def js(source):
    return json.loads(subprocess.check_output(['node','--input-type=module','-e',source],cwd=root))
books=js("import {cinemaBooks as b} from './docs/cinema4-data.js';console.log(JSON.stringify(b))")
orders=js("""import {orderFor} from './docs/math-rules.mjs';
const lines=new Set(); for(const id of ['cookie','penguin','pizza','array','boxes','apple','shop','clock','rocket','bridge'])
for(let grade=1;grade<=5;grade++)for(let seed=1;seed<=80;seed++) lines.add(orderFor(id,{grade,seed}).prompt);
console.log(JSON.stringify([...lines]));""")
# Only fixed curriculum text enters the bundled speech bank.
index={}
silence=np.zeros(int(rate*.045),dtype='float32')
with tempfile.TemporaryDirectory() as tmp:
    linefile=Path(tmp)/'line.txt'
    def speak(line,voice='slt'):
        linefile.write_text(line.replace('’',"'").replace('“','').replace('”',''),encoding='utf-8')
        data=subprocess.check_output(['ffmpeg','-loglevel','error','-f','lavfi','-i',f'flite=textfile={linefile}:voice={voice}','-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse','-ar',str(rate),'-f','f32le','-'])
        return np.frombuffer(data,dtype='<f4')
    for id,b in books.items():
        for i,page in enumerate(b['pages']):
            name=f"{id}-{i+1}"
            encode(name,speak(page['text'],'rms' if page['speaker']=='elder' else 'slt'))
            index[page['text']]=name
    legacy=js("import {chapters} from './docs/reading-data.js';console.log(JSON.stringify([...new Set(['mia','dragon','pool'].flatMap(b=>['ridge','brook','shell','crab'].flatMap(r=>chapters(b,r))))]))")
    for i,line in enumerate(legacy):
        key=f'chapter-{i+1}';encode(key,speak(line));index[line]=key
    for key,line in [('greeting','Hello, explorer! I am ready to play.'),('voice-test','Welcome to Adventure Island. Can you hear me?')]:
        encode(key,speak(line));index[line]=key
    parts={s.strip() for line in orders for s in re.split(r'(\d+)',line) if s.strip() and not s.strip().isdigit()}
    parts.update(str(i) for i in range(0,401))
    offsets={};chunks=[];count=0
    for part in sorted(parts):
        spoken=part.replace('¢',' cents ').replace('-meter','meter').strip(' .,:!?-')
        if not spoken: continue
        sample=speak(spoken);offsets[part]=[round(count/rate,5),round(len(sample)/rate,5)]
        chunks.extend((sample,silence));count+=len(sample)+len(silence)
    encode('math-phrases',np.concatenate(chunks),'32k')
(root/'docs/audio-bank5.js').write_text('export const recordings = '+json.dumps(index,ensure_ascii=False)+';\nexport const fragments = '+json.dumps(offsets,ensure_ascii=False)+';\n')
