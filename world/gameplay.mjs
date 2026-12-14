export const subjects={bakery:'math',greenhouse:'science',library:'english',build:'math'};
export function progress(p){
 return p.sunbeam7??={stops:{},lessons:{},history:[],settings:{},build:{},pet:'Moss',care:{}};
}
export function record(p,id,correct,topic){
 const w=progress(p),l=w.lessons[id],subject=subjects[id]??'math',grade=l?.grade??p.grades[subject],h=w.history;
 h.push({id,subject,grade,level:l?.level??p.difficulty,hints:l?.hints||0,assisted:!!(l?.hints||l?.errors),topic:String(topic).slice(0,90),correct,date:Date.now()});
 if(h.length>120)h.shift();
 if(l){l.tries=(l.tries||0)+1;if(!correct)l.errors=(l.errors||0)+1}
}
export function award(p,id){
 const w=progress(p);
 if(id==='market'||id==='pier'){
   w.excursions??={};
   if(w.excursions[id])return 0;
   w.excursions[id]=Date.now();p.stars+=5;p.lifetimeStars+=5;return 5;
 }
 if(!Object.hasOwn(subjects,id)||w.stops[id])return 0;
 const s=w.lessons[id]||{};
 const stars=id==='build'?5:10;
 w.stops[id]={stars,grade:s.grade??p.grades[subjects[id]],date:Date.now(),errors:s.errors||0,hints:s.hints||0};
 p.stars+=stars;p.lifetimeStars+=stars;
 if(Object.keys(w.stops).length===4)w.ribbon=true;
 return stars;
}
export const nextStop=w=>Object.keys(subjects).find(k=>!w.stops[k]);
