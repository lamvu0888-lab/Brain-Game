// All amounts in the greenhouse are illustrative measurements of identical modeled seedlings.
const rescues = [
  {animal:'sea turtle',home:'Reef',food:'Seagrass',species:'Adult green sea turtles often graze seagrass in shallow seas.'},
  {animal:'tree frog',home:'Forest',food:'Insects',species:'Red-eyed tree frogs shelter in leafy forests and catch insects.'},
  {animal:'fennec fox',home:'Desert',food:'Beetles',species:'Fennec foxes shelter in sandy burrows and can eat beetles.'}
];
export const labSamples = [
  {name:'Iron nail',icon:'nail',pull:true}, {name:'Wood block',icon:'block',pull:false},
  {name:'Copper ring',icon:'copper',pull:false}, {name:'Steel paper clip',icon:'clip',pull:true}
];
export const harborSamples = [
  {name:'Cork',icon:'cork',floats:true}, {name:'Glass marble',icon:'marble',floats:false},
  {name:'Solid iron bolt',icon:'bolt',floats:false}, {name:'Dry pine block',icon:'block',floats:true}
];
export const planets = ['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'];
export function phase(c) {
  if (c < 0) return 'Ice'; if (c === 0) return 'Melting or freezing';
  if (c < 100) return 'Liquid'; if (c === 100) return 'Boiling or condensing';
  return 'Water vapor';
}
export function labOrder(kind, grade=2, level=2, seed=1) {
  const n=Math.abs(Math.floor(Number(seed)||1))%1000000;
  const senior=grade>=3 || level>=4;
  if(kind==='animal')return rescues[n%rescues.length];
  if(kind==='magnet')return labSamples[n%labSamples.length];
  if(kind==='float')return harborSamples[n%harborSamples.length];
  if(kind==='water') {
    const target=(senior?[-15,25,65,105,115]:[-10,20,110])[n%(senior?5:3)];
    return {target,result:phase(target)};
  }
  if(kind==='plant')return {factor:senior && n%2?'light':'water'};
  if(kind==='shadow')return {target:senior&&n%2?'Smaller':'Larger'};
  if(kind==='space'){
    const count=senior?5:grade===1?3:4, first=n%(9-count);
    return {route:planets.slice(first,first+count)};
  }
  if(kind==='circuit')return {wire:senior?'metal paper clip':'copper strip'};
  throw new Error('Unknown science mission '+kind);
}
export const growth=(day,enough)=>5+(enough?4:1)*Math.min(3,Math.max(0,day));
export const shadowWidth=distance=>Math.round(68*420/Math.max(80,Math.min(360,distance)));
