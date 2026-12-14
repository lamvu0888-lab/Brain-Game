import test from 'node:test';
import assert from 'node:assert/strict';
import {construction,display} from '../world/build.js';

const boards=[
  {name:'garden',home:false,key:'villagePieces',x:10.5,z:10.5,rows:3,width:2.1,
   items:['Cottage','Flower bed','Apple tree','Bakery','Path','Pine','Fence','Birdbath']},
  {name:'dollhouse',home:true,key:'roomPieces',x:0,z:-1.5,rows:2,width:.77,
   items:['Sofa','Bed','Plant','Bookcase','Desk','Chair','Puppy bed','Lamp']}
];

function start(board,state={}){
  const {x,z,width,rows,home}=board;
  const log={saves:[],sounds:[],completed:0,exited:0};
  let actions;
  const game=construction({state,home,
    save(){log.saves.push(structuredClone(state))},
    sound(id){log.sounds.push(id)},notify(){},
    buttons(next){actions=next},
    complete(){log.completed++},exit(){log.exited++}
  });
  return {...game,state,log,
    point(slot){return {
      x:x+width*(slot%4-1.5),
      z:z+width*(Math.floor(slot/4)-(rows-1)/2)
    }},
    press(label){
      const entry=actions.find(a=>a.label===label);
      assert.ok(entry,'Missing button '+label);entry.run();
    }
  };
}

for(const b of boards){
  const {name,key,items}=b;
  test('7.0 '+name+' renders and saves each available model with one completion',()=>{
    const session=start(b);
    for(const [i,kind] of items.entries()){
      if(i){
        session.press('New piece');
        session.press(items[i-1]+' ›');
      }
      session.tap(session.point(i));
      session.update(.12);session.update(.29);
      assert.deepEqual(session.state[key][i],{kind,slot:i,turn:0});
    }
    assert.equal(session.log.completed,1);
    assert.equal(session.log.saves.length,items.length);
    assert.deepEqual(session.log.saves.at(-1),session.state);
    const restored=display(session.log.saves.at(-1),b.home);
    assert.equal(restored.userData.action,b.home?'play:home':'build');
    const slots=new Set();
    for(const mesh of restored.children){
      assert.ok(mesh.isInstancedMesh);
      assert.ok(mesh.instanceMatrix.array.every(Number.isFinite));
      mesh.userData.owners.forEach(slot=>slots.add(slot));
    }
    assert.deepEqual([...slots].sort(),items.map((_,i)=>i));
    session.press('Done');
    assert.equal(session.log.exited,1);
    session.dispose();
    assert.equal(session.root.children.length,0);
  });

  test('7.0 '+name+' supports rotate, tap and drag moves, remove, undo and reload',()=>{
    const session=start(b),last=b.rows*4-1;
    session.press('Rotate');
    session.tap(session.point(last));
    session.tap(session.point(1));
    session.press('Rotate');
    assert.deepEqual(session.state[key],[{kind:items[0],slot:1,turn:2}]);
    session.drag(session.point(1));session.drag(session.point(0));session.drop(session.point(0));
    assert.deepEqual(session.state[key],[{kind:items[0],slot:0,turn:2}]);
    session.press('Remove');
    assert.deepEqual(session.state[key],[]);
    session.press('Undo');session.press('Undo');
    assert.deepEqual(session.state[key],[{kind:items[0],slot:1,turn:2}]);
    session.dispose();
    const resumed=start(b,session.log.saves.at(-1));
    resumed.tap(resumed.point(1));
    resumed.tap(resumed.point(last));
    assert.deepEqual(resumed.state[key],[{kind:items[0],slot:last,turn:2}]);
    assert.equal(resumed.log.completed,0);
    resumed.dispose();
  });

  test('7.0 '+name+' rejects occupied, cancelled and off-grid drops without changing state',()=>{
    const session=start(b);
    session.tap(session.point(0));session.press('New piece');session.tap(session.point(2));
    const saved=structuredClone(session.state);
    session.drag(session.point(0));session.drag(session.point(1));
    session.cancel();
    assert.equal(session.root.children.length,2,'preview removed');
    for(const invalid of [session.point(2),session.point(b.rows*4),null,{x:NaN,z:0}]){
      session.drag(session.point(0));session.drag(invalid);session.drop(invalid);
      assert.equal(session.log.sounds.at(-1),'retry');
    }
    assert.deepEqual(session.state,saved);
    assert.equal(session.log.saves.length,2);
    session.dispose();
  });
}

test('7.0 village and room are independent and skip corrupt or duplicate placements',()=>{
  const [village,room]=boards;
  const state={villagePieces:[{kind:'Cottage',slot:0,turn:9},null,{kind:'Bed',slot:3},
    {kind:'Bakery',slot:0},{kind:'Fence',slot:-1},{kind:'Pine',slot:12}]};
  const garden=start(village,state);
  garden.tap(garden.point(1));
  const house=start(room,state);
  house.tap(house.point(0));
  assert.deepEqual(state.villagePieces,[{kind:'Cottage',slot:0,turn:1},{kind:'Cottage',slot:1,turn:0}]);
  assert.deepEqual(state.roomPieces,[{kind:'Sofa',slot:0,turn:0}]);
  garden.dispose();house.dispose();
});
