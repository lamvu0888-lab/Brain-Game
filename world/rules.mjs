import {orderFor} from '../docs/math-rules.mjs';

// Reuse Brain Quest's seeded orders, restricted to quantities a child can
// inspect at once on a small screen. Store the order, so resuming is stable.
export function festivalOrder(grade=2,seed=1,level=2) {
  const {groups,each}=orderFor('cookie',{grade,seed,level});
  const plates=Math.min(grade<2?2:4,groups), size=Math.min(4,each);
  return {plates,size,total:plates*size};
}
export function equalShare(counts,order) {
  return Array.isArray(counts)&&counts.length===order.plates&&
    counts.every(q=>Number.isInteger(q)&&q>0&&q===order.size)&&
    counts.reduce((a,b)=>a+b,0)===order.total;
}
export function transfer(order,counts,to,from=-1){
  if(!Number.isInteger(to)||to<0||to>=order.plates||from===to||
     from>=order.plates||!Number.isInteger(from)||from< -1||
     counts.length!==order.plates||counts.some(n=>!Number.isInteger(n)||n<0||n>order.size)||
     counts[to]===order.size||counts.reduce((a,b)=>a+b,0)>order.total||
     (from>=0&&counts[from]===0))return counts;
  const next=counts.slice();
  if(from>=0)next[from]--;
  next[to]++;
  return next;
}
// An illustrative comparison, not a real-time biological model. Viable bean
// seeds, temperature, air, soil, depth and light are held equal.
export function growth(day,watered){
  const time=Math.min(7,Math.max(0,day));
  return {root:watered&&time>=2,stem:watered?Math.max(0,(time-3)/4):0,
    leaves:watered&&time>=5?time>=7?4:2:0};
}

export const tale=[
  'On festival day, Hana hung a golden pinwheel above the bridge. “Our paper sun will welcome everyone!” she said.',
  'A gust of wind tugged it free. The sun tumbled away. Hana searched the bridge, but she saw only one shiny scrap.',
  'Her puppy Moss sniffed the scrap. It smelled of honey from the bakery. Hana had made the pinwheel there that morning.',
  'Moss dashed toward the trees. Hana spotted a glimmer, a tiny flash of gold, between the green branches.',
  'The pinwheel was caught in a low branch. Hana gently lifted it out. This time she tied its stick to the rail with a sturdy red bow.',
  'The pinwheel spun in the breeze. As the first guests crossed the bridge, Hana gave Moss a special dog biscuit. They had saved the festival sun together.'
];
export const checks=[
  {topic:'main idea',ask:'What was the story mostly about?',choices:['Building a bridge','Finding a lost decoration','Making honey'],answer:1,hint:'Think about what Hana wanted to bring back.'},
  {topic:'cause and effect',ask:'Why did the pinwheel tumble away?',choices:['A gust blew it free','Moss grabbed it','Hana dropped it'],answer:0,hint:'Remember what happened just after Hana hung it up.'},
  {topic:'vocabulary',ask:'What did Hana see when she noticed a glimmer?',choices:['A big shadow','A noisy branch','A tiny flash of light'],answer:2,hint:'What could sunlight do to golden paper?'},
  {topic:'sequence',ask:'What happened just after Moss sniffed the scrap?',choices:['Guests arrived','He ran to the trees','Hana made a sun'],answer:1,hint:'Where did Hana look next?'},
  {topic:'inference',ask:'Why did Hana use a sturdy bow?',choices:['To keep the sun in place','To feed Moss','To hide the bridge'],answer:0,hint:'What could happen if the wind came back?'}
];
