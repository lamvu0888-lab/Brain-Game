import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {construction,display} from '../world/build.js';

function garden(state={}){
  let menu;
  const log={saves:0,completes:0};
  const g=construction({state,home:false,save(){log.saves++},complete(){log.completes++},
    buttons(actions){menu=actions},notify(s){log.notice=s},sound(id){log.sound=id},exit(){}});
  function press(label){
    const entry=menu.find(o=>o.label===label);
    assert.ok(entry,'Missing '+label+' from '+menu.map(o=>o.label));entry.run();
  }
  const tile=slot=>new T.Vector3(-12+((slot%4)-1.5)*2.1,0,9.5+(Math.floor(slot/4)-1)*2.1);
  return {...g,press,log,state,tile,stack:slot=>state.villagePieces?.find(p=>p.slot===slot),
    block(label){press('Blocks');press(label)},
    stamp(slot){g.tap(tile(slot));g.update(.33)}};
}

test('A child can stack three storeys and a crown, undo and resume a saved design',()=>{
  const g=garden();
  g.block('Turret');g.stamp(0);assert.equal(g.log.saves,0);
  g.block('Door');g.stamp(0);g.stamp(0);g.block('Wall');g.stamp(0);
  g.stamp(0);assert.equal(g.log.saves,3);assert.equal(g.log.sound,'retry');
  g.block('Turret');g.stamp(0);
  assert.deepEqual(g.stack(0),{slot:0,kind:'Door',turn:0,above:[{kind:'Window',turn:0},{kind:'Wall',turn:0},{kind:'Turret',turn:0}]});
  g.press('Rotate');assert.equal(g.stack(0).above.at(-1).turn,1);
  assert.equal(g.stack(0).above[0].turn,0);
  g.press('Remove');assert.equal(g.stack(0).above.length,2);
  g.press('Undo');assert.equal(g.stack(0).above.length,3);
  g.block('Window');g.stamp(0);assert.equal(g.log.sound,'retry');
  assert.equal(g.log.completes,1);
  const re=garden(structuredClone(g.state));re.stamp(0);re.press('Remove');
  assert.equal(re.stack(0).above.at(-1).kind,'Wall');
  assert.equal(re.log.completes,0);
  g.dispose();re.dispose();
});

test('Crown movement requires support, is possible by touch or drag, and can be cancelled',()=>{
  const g=garden();
  g.block('Arch');g.stamp(0);g.stamp(1);
  g.block('Roof');g.stamp(0);
  g.stamp(2);assert.equal(g.log.sound,'retry');
  g.stamp(1);assert.equal(g.stack(0).above,undefined);
  assert.equal(g.stack(1).above[0].kind,'Roof');
  g.drag(g.tile(1));g.drag(g.tile(0));g.cancel();
  assert.equal(g.stack(0).above,undefined);
  g.drag(g.tile(1));g.drag(g.tile(0));g.drop(g.tile(0));
  assert.equal(g.stack(1).above,undefined);assert.equal(g.stack(0).above[0].kind,'Roof');
  g.press('Undo');assert.equal(g.stack(1).above.length,1);
  g.block('Door');g.stamp(0);assert.equal(g.log.sound,'retry');
  g.press('Edit');g.press('Pieces');g.press('Flower bed');g.stamp(10);
  g.block('Wall');g.stamp(10);assert.equal(g.log.sound,'retry');
  assert.deepEqual(g.stack(10),{slot:10,kind:'Flower bed',turn:0});
  g.dispose();
});

test('The builder picks a tower by its top and preserves legal layers on reload',()=>{
  const g=garden();
  g.block('Door');g.stamp(5);g.stamp(5);g.stamp(5);
  g.block('Battlements');g.stamp(5);
  const aim=g.tile(5);aim.y=2.33;
  const dir=new T.Vector3(0,-.81,-.59).normalize();
  const ray=new T.Raycaster(aim.clone().addScaledVector(dir,-11),dir);
  const picked=g.pick(ray);
  assert.ok(picked);assert.equal(picked.x,aim.x);assert.equal(picked.z,aim.z);
  const restored=display(g.state);
  assert.ok(restored.children.some(o=>o.userData.levels.includes(3)));
  for(const mesh of restored.children)assert.ok(mesh.instanceMatrix.array.every(Number.isFinite));
  g.dispose();
});

test('Corrupt towers stop at the first unsupported layer and never affect room pieces',()=>{
  const g=garden({roomPieces:[{kind:'Sofa',slot:0,turn:1}],villagePieces:[
    {kind:'Roof',slot:1},{kind:'Window',slot:2,above:[{kind:'Turret',turn:6},{kind:'Window'}]},
    {kind:'Door',slot:3,above:[{kind:'Door'},{kind:'Window'}]},
    {kind:'Wall',slot:4,above:[{kind:'Arch'},null,{kind:'Window'}]},
    {kind:'Wall',slot:7,above:Array(10).fill({kind:'Wall'})},
  ]});
  g.stamp(6);
  assert.equal(g.stack(1),undefined);
  assert.deepEqual(g.stack(2).above,[{kind:'Turret',turn:2}]);
  assert.equal(g.stack(3).above,undefined);
  assert.equal(g.stack(4).above.length,1);
  assert.equal(g.stack(7).above.length,2);
  assert.deepEqual(g.state.roomPieces,[{kind:'Sofa',slot:0,turn:1}]);
  g.dispose();
});
