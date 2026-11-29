import test from 'node:test';
import assert from 'node:assert/strict';
import {pets,petItems,ensurePetState,adoptPet,buyPetItem,equipPetItem,practiceCare,creditPetAdventure,petUnlocked,friendLabel} from '../docs/pet-catalog.js';
const profile=()=>({pet:'fox',petName:'Pip',stars:80,records:{}});
test('six starter companions and six earned species retain individual names after a switch',()=>{
  const p=profile();
  assert.equal(pets.length,12);assert.equal(pets.filter(a=>a.starter).length,6);
  assert.equal(adoptPet(p,'dragon','Ruby'),false);
  assert.equal(adoptPet(p,'kitten','Hazel'),true);assert.equal(p.petName,'Hazel');
  assert.equal(adoptPet(p,'fox'),true);assert.equal(p.petName,'Pip');
  const independent=3;p.records['plant@2']={subject:'science',independent};
  assert.equal(petUnlocked(p,'dragon'),true);assert.equal(adoptPet(p,'dragon','Ruby'),true);
  p.records={};assert.equal(petUnlocked(p,'dragon'),true);
  adoptPet(p,'kitten');assert.equal(p.petName,'Hazel');
});
test('purchases debit once, reject corrupted prices and prevent overspending or unowned equips',()=>{
  const p=profile();assert.equal(buyPetItem(p,'hat'),'bought');assert.equal(p.stars,0);
  assert.equal(buyPetItem(p,'hat'),'owned');assert.equal(buyPetItem(p,'ball'),'funds');
  assert.equal(equipPetItem(p,'ball'),false);assert.equal(equipPetItem(p,'hat'),true);
  assert.equal(ensurePetState(p).worn.head,'hat');equipPetItem(p,'hat');assert.equal(ensurePetState(p).worn.head,undefined);
  assert.equal(buyPetItem(p,'toString'),'unknown');
  for(const stars of [NaN,-7,Infinity,1.3,'80']){p.stars=stars;assert.equal(buyPetItem(p,'brush'),'funds');}
  assert.equal(Object.keys(petItems).length,12);
});
test('care grows friendship without spending stars or paying repeat rewards; time away preserves the bond',()=>{
  const p=profile(),now=new Date(2026,10,29);practiceCare(p,'brush',now);
  assert.equal(practiceCare(p,'brush',now),false);assert.equal(practiceCare(p,'fake',now),false);
  assert.equal(creditPetAdventure(p,'order-1'),true);assert.equal(creditPetAdventure(p,'order-1'),false);
  const n=ensurePetState(p).friends.fox;assert.equal(n,3);
  practiceCare(p,'brush',new Date(2027,0,4));assert.equal(ensurePetState(p).friends.fox,n+1);
  assert.equal(p.stars,80);assert.equal(friendLabel(60),'Kindred spirits');
});
test('imported inventory is restricted to known IDs, owned equipment and finite friendship',()=>{
  const p=profile();p.petCare={owned:['hat','hat','nonsense'],worn:{dish:'bowl',head:'hat'},goal:'hat',friends:{fox:Infinity,kitten:2}};
  const c=ensurePetState(p);assert.deepEqual(c.owned,['hat']);assert.deepEqual(c.worn,{head:'hat'});assert.equal(c.goal,null);assert.deepEqual(c.friends,{fox:0,kitten:2});
});
