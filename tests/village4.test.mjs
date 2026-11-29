import test from 'node:test';
import assert from 'node:assert/strict';
import {makeProfile} from '../docs/journal.js';
import {ensureTown,nodes,walkPath,owns,buyStructure,placePiece,clearPlot,buildLevel,upgradeBuilding,buyDistrict,landOwned,buyFurniture,putFurniture,resetVillageLayout} from '../docs/village4-model.js';

test('town reads the previous cottage, educational buildings and decorations, including plot zero',()=>{
 const p=makeProfile('Explorer');p.homeLots.pizza=0;p.unlocked.push('pizza');p.decorations={'9':'bench'};
 const t=ensureTown(p);assert.deepEqual(t.lots,{0:'pizza',4:'cottage',9:'bench'});
 assert.equal(ensureTown(p),t);assert.equal(owns(p,'pizza'),true);assert.equal(owns(p,'fountain'),false);
});
test('purchase, placement and upgrades preserve ownership and balances on retry',()=>{
 const p=makeProfile();p.stars=400;ensureTown(p);
 assert.equal(buyStructure(p,'cookie'),true);assert.equal(buyStructure(p,'cookie'),false);
 assert.equal(p.stars,250);assert.equal(placePiece(p,'cookie',4),false);assert.equal(placePiece(p,'cookie',0),true);
 assert.equal(placePiece(p,'cookie',7),true);assert.equal(ensureTown(p).lots[0],undefined);
 assert.equal(upgradeBuilding(p,'cookie',1),true);assert.equal(upgradeBuilding(p,'cookie',1),false);
 assert.equal(upgradeBuilding(p,'cookie',2),true);assert.equal(buildLevel(p,'cookie'),3);assert.equal(upgradeBuilding(p,'cookie',3),false);assert.equal(p.stars,50);
 assert.equal(clearPlot(p,7),true);assert.equal(owns(p,'cookie'),true);assert.equal(clearPlot(p,4),false);
});
test('expanded districts protect placement and the layout reset keeps paid and earned possessions',()=>{
 const p=makeProfile();p.stars=799;p.projectItems=['festival-fountain'];
 assert.equal(landOwned(p,63),false);assert.equal(placePiece(p,'cottage',63),false);assert.equal(placePiece(p,'cottage',NaN),false);
 assert.equal(buyDistrict(p,'space'),true);assert.equal(buyDistrict(p,'space'),false);
 assert.equal(placePiece(p,'cottage',63),true);assert.equal(landOwned(p,16),false);
 assert.equal(placePiece(p,'festival-fountain',0),true);assert.equal(placePiece(p,'festival-fountain',3),true);
 assert.equal(ensureTown(p).lots[0],undefined);assert.equal(buyFurniture(p,'lamp'),true);assert.equal(buyFurniture(p,'lamp'),false);
 assert.equal(putFurniture(p,'lamp',0),true);assert.equal(putFurniture(p,'lamp',2),true);
 assert.equal(putFurniture(p,'bed',3),false);assert.equal(putFurniture(p,'bed',3,['bed']),true);
 const before=p.stars;resetVillageLayout(p);const t=ensureTown(p);assert.equal(p.stars,before);assert.deepEqual(t.expansions,['space']);
 assert.deepEqual(t.lots,{4:'cottage'});assert.deepEqual(t.rooms,{1:'chair'});assert.equal(owns(p,'festival-fountain'),true);
 assert.equal(putFurniture(p,'lamp',2),true);
});
test('every public street destination connects to every other destination',()=>{
 for(const start of Object.values(nodes))for(const end of Object.values(nodes)){
  const path=walkPath(start,end);
  assert.deepEqual(path[0],start);assert.deepEqual(path.at(-1),end);
  assert.ok(path.every(point=>point.every(n=>typeof n==='number'&&n>=0&&n<=100)));
 }
 const diagonal=walkPath([51,53],[51,35]);assert.ok(diagonal.length>3,'route takes the fountain street');
});
