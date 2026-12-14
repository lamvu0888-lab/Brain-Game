export const bounds=[-17,17,-10,15.6],inside=[-3.55,3.55,-3.45,4.34];
export const places={
 bakery:{x:-12,z:1,a:Math.PI/2,name:'Sunrise bakery',host:'Poppy',line:'Help me share the cookies fairly.'},
 greenhouse:{x:11,z:-9,a:0,name:'Glasshouse lab',host:'Sage',line:'Let’s grow festival plants together!'},
 library:{x:0,z:-9,a:0,name:'Harbor library',host:'Bea',line:'Can you find our missing paper sun?'},
 home:{x:-11,z:-9,a:0,name:'Hill cottages',host:'Finn',line:'Decorate your tiny dream room.'},
 market:{x:12,z:1,a:-Math.PI/2,name:'Pawprint market',host:'Nell',line:'Can you pay the exact price for a puppy toy?'},
 pier:{x:-6,z:17,a:Math.PI,name:'Penguin pier',host:'Kai',line:'Let’s share lunch fairly with the penguins!'}
};
export function entry(p,n=1.7){return {x:p.x+Math.sin(p.a)*n,z:p.z+Math.cos(p.a)*n}}
export function walls(){
 return Object.values(places).map(p=>({...entry(p,-2.65),w:Math.abs(Math.sin(p.a))>.5?7.1:8.4,d:Math.abs(Math.sin(p.a))>.5?8.4:7.1}));
}
export function nav(rects,limits=bounds,r=.31){
 const [x0,x1,z0,z1]=limits;
 function free(x,z){return x>=x0&&x<=x1&&z>=z0&&z<=z1&&!rects.some(o=>Math.abs(o.x-x)<o.w/2+r&&Math.abs(o.z-z)<o.d/2+r)}
 function valid(v){return v&&Number.isFinite(v.x)&&Number.isFinite(v.z)}
 function clear(a,b){
  if(!valid(a)||!valid(b)||!free(b.x,b.z))return false;
  const n=Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)/.14);
  for(let i=1;i<=n;i++)if(!free(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n))return false;
  return true;
 }
 function path(a,b){
  if(!valid(a)||!valid(b))return [];
  if(clear(a,b))return [b];
  const target={x:Math.max(x0,Math.min(x1,b.x)),z:Math.max(z0,Math.min(z1,b.z))};
  const grid=.45, start={x:a.x,z:a.z,g:0,f:0,i:0,j:0};
  const q=[start],cost=new Map([[0,0]]),visited=new Set();
  const h=p=>Math.hypot(target.x-p.x,target.z-p.z);
  let best=start;
  for(let n=0;q.length&&n<5500;n++){
   let index=0;
   for(let k=1;k<q.length;k++)if(q[k].f<q[index].f)index=k;
   const v=q[index];q[index]=q[q.length-1];q.pop();
   const key=v.i*256+v.j;if(visited.has(key))continue;visited.add(key);
   if(h(v)<h(best))best=v;
   if(h(v)<.5&&clear(v,target)){best={...target,parent:v};break}
   if(h(v)<.45)break;
   for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
     const i=v.i+dx,j=v.j+dz,id=i*256+j,g=v.g+grid*Math.hypot(dx,dz);
     if(visited.has(id)||cost.get(id)<=g)continue;
     const next={x:a.x+i*grid,z:a.z+j*grid,i,j,g,parent:v};
     if(!free(next.x,next.z)||!clear(v,next))continue;
     next.f=g+h(next);q.push(next);cost.set(id,g);
   }
  }
  const way=[];
  while(best.parent){way.unshift({x:best.x,z:best.z});best=best.parent}
  const route=[];let from=a;
  while(way.length){
    let k=way.length-1;while(k>0&&!clear(from,way[k]))k--;
    from=way[k];route.push(from);way.splice(0,k+1);
  }
  return route;
 }
 return {free,clear,path};
}
