import {test} from 'node:test';
import assert from 'node:assert/strict';
import {districts,jobs,festival} from '../docs/atlas9.js';
import {missions} from '../docs/catalog.js';
import {gameLoaders} from '../docs/mission-registry4.js';

test('3D map gives each original activity exactly one district and a working loader',async()=>{
 const catalog=Object.keys(missions).sort();
 assert.equal(catalog.length,41);
 assert.equal(districts.length,9);
 assert.deepEqual(districts.flatMap(d=>d[3]).sort(),catalog);
 assert.deepEqual(Object.keys(gameLoaders).sort(),catalog);
 for(const id of catalog)assert.equal(typeof await gameLoaders[id](),'function',id);
});
test('jobs cover the original catalog and the festival uses seven distinct journal IDs',()=>{
 const catalog=Object.keys(missions).sort();
 assert.equal(Object.keys(jobs).length,12);
 assert.deepEqual([...new Set(Object.values(jobs).flatMap(job=>job.slice(2)))].sort(),catalog);
 assert.equal(festival.length,7);
 assert.equal(new Set(festival).size,7);
 for(const id of festival)assert.ok(Object.hasOwn(missions,id),id);
});
