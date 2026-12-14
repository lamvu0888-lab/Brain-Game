// Build the offline voice bank with FFmpeg, Flite and libmp3lame.
// No names, profile data, network calls or external speech keys are used.
import {tale,checks} from '../world/rules.mjs';
import {execFileSync} from 'node:child_process';
import {writeFileSync,mkdtempSync,mkdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const dir=fileURLToPath(new URL('../docs/assets/sound7/',import.meta.url));
const tmp=mkdtempSync(join(tmpdir(),'bq-speech-'));
const check=process.argv.includes('--check');
mkdirSync(dir,{recursive:true});
try {
  for(const [key,lines] of [['sun',tale],['ask',checks.map(c=>c.ask)]]){
    for(const [i,line] of lines.entries()){
      const name=key+'-'+(i+1)+'.mp3',out=join(dir,name);
      if(!check){
        writeFileSync(join(tmp,'line.txt'),line.replace(/[“”]/g,'').replace(/’/g,"'"));
        execFileSync('ffmpeg',['-nostdin','-v','error','-y','-f','lavfi','-i','flite=textfile=line.txt:voice=slt',
          '-af','highpass=f=75,atempo=0.96,loudnorm=I=-18:TP=-2:LRA=8,afade=t=in:d=0.009',
          '-ac','1','-ar','24000','-codec:a','libmp3lame','-b:a','48k',out],{cwd:tmp});
      }
      const wav=execFileSync('ffmpeg',['-nostdin','-v','error','-xerror','-i',out,'-ar','24000','-ac','1','-f','f32le','-']);
      let peak=0,energy=0;
      for(let j=0;j<wav.length;j+=4){
        const v=wav.readFloatLE(j); peak=Math.max(peak,Math.abs(v));energy+=v*v;
      }
      if(wav.length<96000 || peak>.999 || !(energy*4/wav.length>.0001))throw Error('Invalid voice clip '+name);
      console.log(name,(wav.length/96000).toFixed(2)+'s',peak.toFixed(2)+' peak');
    }
  }
} finally {
  rmSync(tmp,{recursive:true,force:true});
}
