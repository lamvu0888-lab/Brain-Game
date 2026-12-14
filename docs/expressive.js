// Both readers share the same offline performances. Never upload a child's
// voice, name, answers or reading text to a speech service.
import {friendTakes} from './voices11.js';
import {performances} from './voices10.js';

const normalize=s=>String(s).replace(/[‘’]/g,"'").replace(/[“”]/g,'"').trim().replace(/\s+/g,' ');
const scripts=new Map(Object.entries({...performances,...friendTakes}).map(([k,v])=>[normalize(k),v]));
export const takeFor=text=>scripts.get(normalize(text))??null;
const pools=new WeakMap();
export async function decodeTake(context,take){
 const [path,start,end]=take;
 let cache=pools.get(context);
 if(!cache){cache=new Map();pools.set(context,cache)}
 let task=cache.get(path);
 if(!task){
  task=fetch(path).then(response=>{
   if(!response.ok)throw Error('Missing voice bank');
   return response.arrayBuffer();
  }).then(data=>context.decodeAudioData(data));
 }
 cache.delete(path);cache.set(path,task);
 if(cache.size>2)cache.delete(cache.keys().next().value);
 try{
  const buffer=await task;
  if(!(start>=0&&end>start&&end<=buffer.duration+.08))throw Error('Incomplete recording');
  return buffer;
 }catch(error){
  if(cache.get(path)===task)cache.delete(path);
  throw error;
 }
}

// Classic generates new quantities every round. Use whole phrases, speaking
// the hundreds and remainder separately only when a number has both.
export function mathTakes(text){
 const keys=String(text).split(/(\d+)/).map(s=>s.trim()).filter(s=>s&&/[\w¢]/.test(s));
 const takes=[];
 for(const key of keys){
  const n=Number(key);
  if(Number.isInteger(n)&&n>100&&n<=400&&n%100){
   takes.push(takeFor('math:'+(n-n%100)),takeFor('math:'+(n%100)));
  }else takes.push(takeFor('math:'+key));
 }
 return takes.length&&takes.every(Boolean)?takes:null;
}
