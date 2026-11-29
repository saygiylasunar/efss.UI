import {test} from 'node:test';import assert from 'node:assert/strict';import {ecosystemExample,upgrade,validateDocument,impact} from '../src/ecosystem.mjs';import {example} from '../src/model.mjs';
test('single document roundtrip',()=>{const d=ecosystemExample();assert.deepEqual(validateDocument(JSON.parse(JSON.stringify(d))).errors,[]);assert.equal(d.graphs.length,2);});
test('v1 upgrade',()=>assert.deepEqual(validateDocument(upgrade(example())).errors,[]));
test('broken cross-port rejected',()=>{const d=ecosystemExample();d.crossEdges[0].to.port='bad';assert.ok(validateDocument(d).errors.length);});
test('broken hierarchy rejected',()=>{const d=ecosystemExample();d.graphs[1].parent.node='bad';assert.ok(validateDocument(d).errors.length);});
test('dangling refs rejected',()=>{const d=ecosystemExample();d.graphs[1].nodes[0].refs=[{graph:'bad',node:'bad',relation:'uses'}];assert.ok(validateDocument(d).errors.length);});
test('impact reaches child nodes',()=>assert.ok(impact(ecosystemExample(),'root','combat').some(x=>x.graph==='combat-detail')));
