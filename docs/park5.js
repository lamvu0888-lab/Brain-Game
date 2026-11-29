const colors=['#256a62','#e97844','#efb733','#626ab4','#b54d75'];
// Coordinates use the viewBox so a picture survives rotation and resizing.
export function parkPlay(root,p,mode,{back,save,sound}){
 const events=new AbortController(),listen=(el,name,fn)=>el.addEventListener(name,fn,{signal:events.signal});
 const studio=mode==='studio',title=studio?'Seaside art studio':'Clover mini golf';
 root.innerHTML='<section class="park-play"><div class="park-title"><button data-out>‹ Play park</button><h2>'+title+'</h2></div>'+
 '<div class="park-table '+mode+'"><svg viewBox="0 0 600 340" aria-label="'+(studio?'Drawing paper':'Putting green')+'" role="img"></svg></div><p role="status"></p><div class="park-tools"></div></section>';
 const svg=root.querySelector('.park-table svg'),tools=root.querySelector('.park-tools'),note=root.querySelector('[role=status]');
 const ns='http://www.w3.org/2000/svg';
 function shape(tag,attrs){const n=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))n.setAttribute(key,v);svg.append(n);return n}
 function point(e){const m=svg.getScreenCTM();if(!m)return [0,0];const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return [Math.max(7,Math.min(593,Math.round(pt.x))),Math.max(7,Math.min(333,Math.round(pt.y)))]}
 listen(root.querySelector('[data-out]'),'click',back);
 let held=null,timer=0;
 if(studio){
   let color=colors[0],strokes=(Array.isArray(p.studio5)?p.studio5:[]).slice(-48).filter(s=>colors.includes(s.color)&&typeof s.points==='string'&&/^[0-9, ]{1,9000}$/.test(s.points));
   const path=s=>shape('polyline',{points:s.points,stroke:s.color,'stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round',fill:'none'});
   const saved=()=>{p.studio5=strokes;save();note.textContent='Picture saved.'};
   function add(points){strokes=[...strokes.slice(-47),{color,points}];svg.replaceChildren();strokes.forEach(path);saved()}
   strokes.forEach(path);
   note.textContent='Draw with your finger, or add a flower stamp.';
   tools.innerHTML=colors.map((c,i)=>'<button data-ink="'+c+'" aria-label="'+['Forest','Coral','Gold','Blue','Berry'][i]+' ink" aria-pressed="'+(i===0)+'" style="--ink:'+c+'"></button>').join('')+'<button data-stamp>Stamp a flower</button><button data-undo>Undo</button>';
   listen(tools,'click',e=>{
     const b=e.target.closest('button');if(!b)return;
     if(b.dataset.ink){color=b.dataset.ink;tools.querySelectorAll('[data-ink]').forEach(k=>k.setAttribute('aria-pressed',String(k===b)));return}
     if(b.hasAttribute('data-undo')){strokes.pop();svg.lastElementChild?.remove();saved();return}
     const x=75+(strokes.length*87)%450,y=75+(strokes.length*63)%185,pts=[];
     for(let i=0;i<=96;i++){const a=i*Math.PI/48,r=26+13*Math.cos(5*a);pts.push(Math.round(x+r*Math.cos(a))+','+Math.round(y+r*Math.sin(a)))}add(pts.join(' '));sound('collect')
   });
   listen(svg,'pointerdown',e=>{if(held||e.button!==0)return;svg.setPointerCapture(e.pointerId);const a=point(e).join(',');held={id:e.pointerId,pts:[a,a],line:path({color,points:a+' '+a})}});
   listen(svg,'pointermove',e=>{if(held?.id!==e.pointerId||held.pts.length>=800)return;held.pts.push(point(e).join(','));held.line.setAttribute('points',held.pts.join(' '))});
   listen(svg,'pointerup',e=>{if(held?.id!==e.pointerId)return;const pts=held.pts.join(' ');held=null;add(pts)});
   listen(svg,'pointercancel',()=>{held?.line.remove();held=null})
 }else{
   const holes=[[470,112],[425,235],[175,102]];
   let hole=0,x=95,y=245,strokes=0,angle=-20,power=65;
   const cup=shape('ellipse',{rx:17,ry:11,fill:'#29382e'}),flag=shape('path',{fill:'#f37351',stroke:'#673e38','stroke-width':3});
   const line=shape('path',{fill:'none',stroke:'#f8ffbe','stroke-width':4,'stroke-dasharray':'7 6'});
   const ball=shape('circle',{r:10,fill:'ivory',stroke:'#695f47','stroke-width':2});
   tools.innerHTML='<label>Aim <input data-aim type="range" min="-180" max="180" value="-20"></label><label>Power <input data-power type="range" min="10" max="100" value="65"></label><button data-putt>Putt</button>';
   const inputs=[...tools.querySelectorAll('input')];
   function aim(){const a=angle*Math.PI/180,len=power*4.4;return [Math.max(10,Math.min(590,x+Math.cos(a)*len)),Math.max(10,Math.min(330,y+Math.sin(a)*len))]}
   function draw(){const [hx,hy]=holes[hole],[ax,ay]=aim();cup.setAttribute('cx',hx);cup.setAttribute('cy',hy);flag.setAttribute('d','M'+hx+' '+hy+'v-38l23 7-23 8');ball.setAttribute('cx',x);ball.setAttribute('cy',y);line.setAttribute('d','M'+x+' '+y+'L'+ax+' '+ay)}
   function putt(){
     if(timer)return;const [ax,ay]=aim(),[hx,hy]=holes[hole],dx=ax-x,dy=ay-y;
     const near=Math.max(0,Math.min(1,((hx-x)*dx+(hy-y)*dy)/(dx*dx+dy*dy||1)));
     const sunk=Math.hypot(x+near*dx-hx,y+near*dy-hy)<17;
     const sx=x,sy=y,tx=sunk?hx:ax,ty=sunk?hy:ay,start=performance.now();strokes++;sound('tap');
     function frame(t){const u=p.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(t-start)/520),v=1-(1-u)**2;x=sx+(tx-sx)*v;y=sy+(ty-sy)*v;draw();
       if(u<1){timer=requestAnimationFrame(frame);return}timer=0;
       if(sunk){note.textContent='In the cup in '+strokes+'! Try the next flag.';hole=(hole+1)%holes.length;x=95;y=245;strokes=0;sound('success')}
       else note.textContent='Roll '+strokes+'. Aim your next putt.';draw()
     }timer=requestAnimationFrame(frame)
   }
   inputs.forEach(input=>listen(input,'input',()=>{angle=+inputs[0].value;power=+inputs[1].value;draw()}));listen(tools.querySelector('button'),'click',putt);
   function aimAt(e){const [px,py]=point(e);angle=Math.atan2(py-y,px-x)*180/Math.PI;power=Math.min(100,Math.max(1,Math.hypot(px-x,py-y)/4.4));inputs[0].value=angle;inputs[1].value=power;draw()}
   listen(svg,'pointerdown',e=>{if(held!==null||timer||e.button!==0)return;held=e.pointerId;svg.setPointerCapture(e.pointerId);aimAt(e)});
   listen(svg,'pointermove',e=>{if(held===e.pointerId)aimAt(e)});
   listen(svg,'pointerup',e=>{if(held!==e.pointerId)return;held=null;aimAt(e);putt()});listen(svg,'pointercancel',()=>{held=null});
   note.textContent='Touch the green to aim and release to putt. You can also use the sliders.';draw()
 }
 return ()=>{events.abort();cancelAnimationFrame(timer)}
}
