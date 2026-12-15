// Move the family's explorer into an activity without swapping out its live
// model or draft. The path stays on the near side of the demonstration area.
import * as T from 'three';
import {explorer} from './actors.js';
import {companion} from './companions.js';
import {spot} from './render.js';

const clamp=T.MathUtils.clamp;
export function walkCamera({ctx,scene,cam,hud,reduced}){
 const p=ctx.profile,doc=hud.ownerDocument;
 const group=new T.Group(),player=explorer(p.outfit);
 const id=p.sunbeam7?.companion||p.pet;
 const pet=companion(['puppy','kitten','fox','panda'].includes(id)?id:'puppy');
 const pad=doc.createElement('div'),knob=doc.createElement('span');
 pad.className='stage-stick';pad.setAttribute('aria-label','Walk');pad.append(knob);hud.append(pad);
 group.add(player,pet);scene.add(group);
 player.scale.setScalar(.66);pet.scale.setScalar(.65);
 const a=spot(.68),b=spot(.63);group.add(a,b);
 player.position.set(-.54,0,4.39);player.rotation.y=Math.PI;pet.position.set(.31,0,4.56);
 const keys=new Set(),stick=new T.Vector2(),forward=new T.Vector3(),right=new T.Vector3(),to=new T.Vector3();
 let target=null,held=null,yaw=0,tilt=.146,lastTap=-4,time=0;
 function steer(e){
  const r=pad.getBoundingClientRect();
  stick.set((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5).multiplyScalar(3.5).clampLength(0,1);
  knob.style.transform='translate('+stick.x*26+'px,'+stick.y*26+'px)';
 }
 pad.onpointerdown=e=>{if(held!=null)return;held=e.pointerId;pad.setPointerCapture(held);steer(e);target=null};
 pad.onpointermove=e=>{if(e.pointerId===held)steer(e)};
 function halt(){held=null;stick.set(0,0);knob.style.transform='';keys.clear();target=null}
 pad.onlostpointercapture=pad.onpointercancel=halt;
 const stop=new doc.defaultView.AbortController();
 doc.addEventListener('keydown',e=>{
  if(!e.target.closest?.('input, textarea, button')&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)){
   e.preventDefault();target=null;keys.add(e.code);
  }
 },{signal:stop.signal});
 doc.addEventListener('keyup',e=>keys.delete(e.code),{signal:stop.signal});
 doc.defaultView.addEventListener('blur',halt,{signal:stop.signal});
 function down(a,b){return +(keys.has(a)||keys.has(b))}
 const floor=v=>v.set(clamp(v.x,-3.61,3.61),0,clamp(v.z,2.98,5.75));
 function update(dt,w,h,mid,zoom){
  if(!reduced||target||keys.size||stick.lengthSq())time+=dt;
  forward.set(-Math.sin(yaw),0,-Math.cos(yaw));right.set(-forward.z,0,forward.x);
  const pos=player.position,was=pos.clone();
  if(target){
   to.subVectors(target,pos);if(to.length()<.045)target=null;
  }else to.copy(forward).multiplyScalar(-stick.y+down('KeyW','ArrowUp')-down('KeyS','ArrowDown')).addScaledVector(right,stick.x+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'));
  const speed=dt*2.55;
  if(target)to.clampLength(0,speed);else to.clampLength(0,1).multiplyScalar(speed);
  floor(pos.add(to));
  const moving=pos.distanceTo(was)>.001;
  const angle=(!moving?Math.PI+yaw:Math.atan2(to.x,to.z))-player.rotation.y;
  player.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*(1-Math.exp(-12*dt));
  const goal=pos.clone().addScaledVector(right,pos.x>2.6?-.76:.76).addScaledVector(forward,-.12);
  const dist=goal.distanceTo(pet.position);
  if(dist>.08){
   pet.rotation.y=Math.atan2(goal.x-pet.position.x,goal.z-pet.position.z);
   pet.position.lerp(goal,1-Math.exp(-6*dt));
  }else pet.rotation.y=Math.PI+yaw;
  player.userData.tick(time,dt,moving?2:0,time-lastTap<.6?'open':moving?'walk':'idle');
  pet.userData.tick(time,dt,dist>.08?2:0,time-lastTap<.6?'happy':dist>.08?'walk':'idle');
  a.position.copy(pos);a.position.y=.018;b.position.copy(pet.position);b.position.y=.018;
  const distance=(w<h?2.7:3.34)/zoom;
  cam.position.copy(pos).addScaledVector(forward,-distance);cam.position.y=1.45+distance*.242;
  to.copy(pos).addScaledVector(forward,2.5);to.y=1.05-tilt*3;
  cam.lookAt(to);
  cam.fov=w<h?68:48;cam.setViewOffset(w,h,0,h/2-mid,w,h);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 }
 return {update,group,
  move(v){target=floor(v.clone())},
  use(){lastTap=time},
  turn(dx,dy){target=null;yaw=clamp(yaw-dx*.004,-.803,.803);tilt=clamp(tilt+dy*.002,-.37,.55)},
  dispose(){stop.abort();pad.remove();group.removeFromParent()}
 };
}
