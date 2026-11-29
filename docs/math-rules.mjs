// Deterministic integer-only orders. UI actions, retry explanations and transfer notes
// all read these same values. Clock times use minutes and money uses whole cents.
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, Math.trunc(Number(n) || 0)));
export function rng(seed) {
  let n = 2166136261;
  for (const c of String(seed)) n = Math.imul(n ^ c.charCodeAt(0),16777619);
  return (lo,hi) => {
    n = (n + 0x6d2b79f5) >>> 0;
    let t = Math.imul(n ^ n >>> 15,1 | n);
    t ^= t + Math.imul(t ^ t >>> 7,61 | t);
    return lo + (((t ^ t >>> 14) >>> 0) % (hi - lo + 1));
  };
}
export function clockTime(mins) {
  const m = ((mins % 720) + 720) % 720;
  return (Math.floor(m / 60) || 12) + ':' + String(m % 60).padStart(2,'0');
}
export function orderFor(kind, { grade=2, level=2, seed=1, table=0 } = {}) {
  const g=clamp(grade,1,5), d=clamp(level,1,5), fact=clamp(table,0,12);
  const pick=rng(kind + ':' + seed);
  const groups=fact ? pick(1,12) : pick(2,Math.min(6,g + (d>=4?3:2)));
  const each=fact || pick(2,Math.min(12,g + (d>=4?5:2)));
  const total=groups*each;
  const repeat=Array(groups).fill(each).join(' + ');
  const base={kind,grade:g,level:d,groups,each,total};
  switch(kind) {
    case 'cookie':
      return {...base,goal:total,prompt:`Bake for ${groups} friends. Each friend ordered ${each} cookies. Fill every plate, then ring the bell!`, note:`How many cookies fill ${groups} plates with ${each} on each?`, explanation:`${repeat} = ${total}. That’s ${groups} × ${each} = ${total} cookies.`, hints:['Every customer needs the same number. Start with one plate.',`Count to ${each} on each plate. Then count the plates in groups of ${each}.`]};
    case 'penguin':
      return {...base,goal:each,prompt:`Share all ${total} fish equally among ${groups} penguins. Can everyone have the same lunch?`,note:`Split ${total} fish equally among ${groups} penguins. How many per penguin?`,explanation:`${total} fish shared by ${groups} penguins gives ${each} each. ${total} ÷ ${groups} = ${each}.`,hints:['Try giving one fish to every penguin, then go around again.',`Keep the plates level. Count in groups of ${groups} until the bucket is empty.`]};
    case 'array':
      return {...base,goal:total,prompt:`Design the festival bed with ${groups} rows of ${each} flowers. Slide the markers until the plot is ready.`,note:`How many flowers grow in ${groups} rows of ${each}?`,explanation:`${groups} rows × ${each} flowers = ${total} flowers. Each row adds ${each}.`,hints:['Look across for one row. Look down to count all the rows.',`Set the rows to ${groups}. Then plant ${each} flowers across every row.`]};
    case 'boxes': {
      const rest=g>=4 && each>1 ? pick(1,each-1) : 0;
      const stock=total+rest;
      return {...base,stock,rest,goal:groups,prompt:`The dock has ${stock} parcels. Each crate fits exactly ${each}. Build all the full crates you can.`,note:`How many full crates of ${each} can you make from ${stock} parcels?`,explanation:`${stock} ÷ ${each} = ${groups}${rest ? ' remainder '+rest : ''}. The dock holds ${groups} full crates${rest?' and '+rest+' loose parcel'+(rest===1?'':'s'):''}.`,hints:['Set out a crate for each full group. Loose parcels can stay on the dock.',`Count in ${each}s. Stop before there are too few parcels to fill another crate.`]};
    }
    case 'apple': {
      const start=pick(g+1,g*6+2), needed=pick(2,Math.min(14,g+d+5));
      const gift=g>2 && d>=2 ? pick(1,Math.min(needed-1,4)):0, target=start+needed-gift;
      return {...base,start,needed,gift,target,goal:needed,prompt:`Dino packed ${start} apples. ${gift?'He must give '+gift+' to Owl and ': 'He needs to '}bring ${target} to the picnic. Pick the apples he still needs.`,note:`Dino starts with ${start} apples${gift?' and gives away '+gift:''}. How many must he pick to finish with ${target}?`,explanation:`${start} + ${needed}${gift?' − '+gift:''} = ${target}. The picnic basket is ready!`,hints:['Count what Dino already has. Only pick the missing apples.',`Count up from ${start} to ${target+gift}${gift?' so there will be enough for Owl too':''}.`]};
    }
    case 'pizza': {
      const pairs=g===1?[[1,2]]:g===2?[[1,2],[1,4]]:g===3?[[2,3],[3,4],[1,3]]:[[2,5],[3,4],[5,6],[3,5]];
      const [num,den]=pairs[pick(0,pairs.length-1)];
      const slices=den*(g<3 && den===2?4:2), covered=slices*num/den;
      const names={'1/2':'one half','1/4':'one quarter','1/3':'one third','2/3':'two thirds','3/4':'three quarters','2/5':'two fifths','5/6':'five sixths','3/5':'three fifths'};
      return {...base,num,den,slices,covered,goal:covered,prompt:`One pizza for the picnic, please! Top ${names[num+'/'+den]} with tomatoes. Tap slices to add or remove toppings.`,note:`A pizza has ${slices} equal slices. How many is ${num}/${den} of it?`,explanation:`${slices} ÷ ${den} = ${slices/den} slices per group. ${num} of those groups covers ${covered} slices.`,hints:[`Imagine splitting the whole pizza into ${den} equal groups.`,`Each group has ${slices/den} slices. Top ${num} group${num===1?'':'s'}.`]};
    }
    case 'shop': {
      const pear=g===1?pick(1,4):pick(2,g*5)*5, bread=g===1?pick(2,5):pick(2,g*4)*5;
      const qty=g>=3&&d>=2?2:1, discount=g>=4?5:0;
      const cost=pear*qty+bread-discount, tender=g===1?cost:Math.ceil((cost+1)/25)*25;
      const due=g===1?cost:tender-cost;
      return {...base,pear,bread,qty,discount,cost,tender,due,goal:due,prompt:`Pip buys a loaf and ${qty===1?'one pear':'two pears'}${discount?' with a 5¢ coupon':''}. Scan each item, then ${g===1?'pay the bill':'give change from '+tender+'¢'}.`,note:`Bread costs ${bread}¢ and ${qty} pear${qty===1?'':'s'} cost${qty===1?'s':''} ${pear}¢ each${discount?' with a '+discount+'¢ coupon on the bill':''}. ${g===1?'How many cents is the bill?':'How many cents of change from '+tender+'¢?'}`,explanation:`The bill is ${bread} + ${qty===1?pear:qty+' × '+pear}${discount?' − '+discount:''} = ${cost}¢. ${g===1?'The coins pay the full bill.':tender+' − '+cost+' = '+due+'¢ change.'}`,hints:['Scan every item before opening the till.',g===1?'Make coins add up to the bill.':`Count up from the bill to ${tender}¢.`]};
    }
    case 'bridge':
    case 'rocket': {
      const pieces=[pick(1,3),pick(2,4),pick(3,6),pick(2,g+d+3),pick(2,g*3+1)];
      const goals=[3,5,6,9,12,17,18,20,21];
      const mask=goals[pick(0,goals.length-1)];
      const goal=pieces.reduce((v,x,i)=>v+((mask & 1<<i)?x:0),0);
      const bridge=kind==='bridge';
      return {...base,pieces,goal,prompt:bridge?`Span the ${goal}-meter stream. Fit planks end to end so Pip can cross.`:`The moon ferry needs ${goal} energy units. Connect fuel cells with exactly that much power.`,note:`The goal is ${goal}. With ${pieces[0]} already in place, how many more are needed?`,noteGoal:goal-pieces[0],explanation:`The pieces add up to ${goal}${bridge?' meters. The bridge reaches the far bank!':' units. The ferry is ready to launch!'}`,hints:['Start with one piece. Find how much is still missing.',`If your total passes ${goal}, take out a piece and try a smaller one.`]};
    }
    case 'clock': {
      const step=g===1?30:5,start=pick(1,11)*60 + pick(0,60/step-1)*step;
      const elapsed=g>=3?pick(2,g*4)*5:0, time=(start+elapsed)%720;
      return {...base,step,start,elapsed,time,goal:time,prompt:elapsed?`The train leaves at ${clockTime(start)}. It arrives ${elapsed} minutes later. Set the station clock for its arrival.`:`The picnic train leaves at ${clockTime(start)}. Set the clock for departure.`,note:`What does the station clock show ${elapsed} minutes after ${clockTime(start)}?`,explanation:`The train’s ${elapsed?'arrival':'departure'} time is ${clockTime(time)}.`,hints:['The short hand points to the hour. The long hand counts minutes.',elapsed?`Start at ${clockTime(start)} and count ahead in steps of five.`:'Each numbered mark on the minute circle stands for five minutes.']};
    }
    default: throw new Error('Unknown math mission: '+kind);
  }
}
