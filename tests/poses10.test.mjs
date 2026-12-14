import test from 'node:test';
import assert from 'node:assert/strict';
import {Box3,Vector3} from 'three';
import {explorer,puppy} from '../world/actors.js';

const pose=(model,action,t=0,dt=1)=>model.userData.tick(t,dt,0,action);
const bounds=model=>new Box3().setFromObject(model,true);
const grip=hero=>hero.userData.hand.getWorldPosition(new Vector3());

test('The rider stays on the chute and keeps a hand on the swing rope',()=>{
  const hero=explorer();
  for(let i=0;i<16;i++){
    const t=i*.27;
    pose(hero,'slide',t);
    assert.ok(Math.abs(bounds(hero).min.y)<.01);
    pose(hero,'swing',t);
    const hand=grip(hero);
    assert.ok(Math.abs(hand.x-.31)<.025&&Math.abs(hand.z)<.03);
    assert.ok(hand.y>.70&&hand.y<.78);
  }
});

test('The fishing grip follows world transforms, and poses reset after the ride',()=>{
  const hero=explorer();
  hero.position.set(4,1,-12);
  hero.rotation.y=Math.PI/2;
  for(const action of ['sail','fish']){
    for(let i=0;i<12;i++){
      pose(hero,action,i*.25);
      assert.ok(grip(hero).distanceTo(new Vector3(4.30,1.85,-12.19))<.03);
    }
  }
  for(const action of ['sit','climb','slide','jump','ride','idle'])pose(hero,action);
  assert.deepEqual(hero.position.toArray(),[4,1,-12]);
  assert.equal(hero.rotation.y,Math.PI/2);
  assert.ok(Math.abs(bounds(hero).min.y-1)<.01);
  assert.ok(grip(hero).y<1.55);
});

test('The seated puppy keeps its front and back paws on deck',()=>{
  const dog=puppy();
  const paws=dog.getObjectsByProperty('name','pup paw');
  assert.equal(paws.length,4);
  pose(dog,'sit',0,0);
  assert.equal(dog.getObjectByName('haunches').rotation.x,-.4);
  for(let i=0;i<12;i++){
    pose(dog,'sit',i*.27);
    dog.updateMatrixWorld();
    for(const paw of paws)assert.ok(Math.abs(bounds(paw).min.y)<.01);
  }
  pose(dog,'idle',0,0);
  assert.ok(Math.abs(dog.getObjectByName('haunches').rotation.x)<1e-6);
});
