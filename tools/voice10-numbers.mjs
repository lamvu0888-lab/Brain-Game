// Local narration pieces for integer-only Classic orders. A single narrator
// and speech rate keep joined numbers and sentence fragments consistent.
import {fragments} from '../docs/audio-bank5.js';
import {pizzaRecordings} from '../docs/pizza-audio.mjs';

const small='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const tens='zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
function spoken(n){
 if(n<20)return small[n];
 if(n>=100)return small[n/100]+' hundred';
 return tens[Math.floor(n/10)]+(n%10?'-'+small[n%10]:'');
}
const lines=[];
function numberCue(key,reading){
 lines.push({bank:'numbers',text:'math:'+key,voice:'af_heart',speed:.95,reading});
}
for(let i=0;i<100;i++)numberCue(i,spoken(i));
for(const i of [100,200,300,400])numberCue(i,spoken(i));
for(const key of Object.keys(fragments)){
 if(/^\d+$/.test(key)||Object.hasOwn(pizzaRecordings,key))continue;
 const reading=key.replace(/^[.\-]\s*/,'').replace(/^¢ coupon/,'cent coupon').replaceAll('¢','cents');
 numberCue(key,reading);
}
numberCue('00',"o'clock");
numberCue('05','oh five');
export default lines;
