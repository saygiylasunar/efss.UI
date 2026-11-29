import {test} from 'node:test'; import assert from 'node:assert/strict'; import {example,validate,migrate,decisionExample} from '../src/model.mjs';
test('feedback cycles allowed',()=>assert.deepEqual(validate(example()).errors,[]));
test('dangling ports rejected',()=>{const g=example();g.edges[0].to.port='missing';assert.ok(validate(g).errors.length)});
test('duplicate input rejected',()=>{const g=example();g.edges.push({...g.edges[0],id:'dup'});assert.ok(validate(g).errors.length)});
test('legacy flow import',()=>{const g=migrate({version:2,nodes:[{id:'a',type:'mechanic',title:'A',x:0,y:0},{id:'b',type:'system',title:'B',x:20,y:20}],edges:[{id:'e',source:'a',target:'b',kind:'flow'}]});assert.deepEqual(validate(g).errors,[])});

test('decision loop example',()=>assert.deepEqual(validate(decisionExample()).errors,[]));
