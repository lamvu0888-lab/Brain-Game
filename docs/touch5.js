// A captured pointer travels with a lightweight preview; taps stay with the scene's normal buttons.
export function dragTo(root,{source,target,accept=()=>true,drop,preview,pickup,eligible=()=>true}){
 const controller=new AbortController(),options={signal:controller.signal};
 let drag=null,ghost,over,blockUntil=0;
 function clear(){
   over?.classList.remove('drop-ready');over=null;ghost?.remove();ghost=null;
   if(drag?.el.hasPointerCapture?.(drag.id))drag.el.releasePointerCapture(drag.id);
   drag=null;
 }
 function hit(e){
   const t=document.elementFromPoint(e.clientX,e.clientY)?.closest(target);
   return t&&root.contains(t)&&accept(drag.el,t)?t:null;
 }
 root.addEventListener('pointerdown',e=>{
   blockUntil=0; // A new press is a new interaction, even immediately after a drop.
   const el=e.target.closest(source);
   if(drag||e.button!==0||!el||el.disabled||!eligible(el))return;
   drag={el,id:e.pointerId,x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId)
 },options);
 root.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(!ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
   if(!ghost){
     ghost=document.createElement('div');ghost.className='island-drag';ghost.setAttribute('aria-hidden','true');
     const img=preview?.(drag.el)||drag.el.querySelector('img,svg');
     if(img)ghost.append(img.cloneNode(true));else ghost.textContent=drag.el.textContent;
     document.body.append(ghost);pickup?.(drag.el)
   }
   ghost.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';const t=hit(e);
   if(over!==t){over?.classList.remove('drop-ready');over=t;over?.classList.add('drop-ready')}
 },options);
 root.addEventListener('pointerup',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const el=drag.el,t=ghost?hit(e):null;if(ghost)blockUntil=performance.now()+320;
   clear();if(t)drop(el,t)
 },options);
 root.addEventListener('pointercancel',e=>{if(drag?.id===e.pointerId){blockUntil=performance.now()+320;clear()}},options);
 root.addEventListener('click',e=>{if(e.detail&&performance.now()<blockUntil){e.preventDefault();e.stopImmediatePropagation()}},{...options,capture:true});
 return ()=>{clear();controller.abort()};
}
