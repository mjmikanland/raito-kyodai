import assert from 'node:assert/strict';
import {STAGES,evaluate,matches} from './dist/circuit.mjs';
const lit=(i,s)=>[...evaluate(STAGES[i].edges,s).lit].join('');
assert.equal(lit(0,{A:false}),'');assert.equal(lit(0,{A:true}),'L');
assert.equal(lit(1,{A:true,link:false}),'');assert.equal(lit(1,{A:true,link:true}),'L');
assert.equal(lit(1,{A:false,link:true}),'');
assert.equal(lit(2,{A:true,B:false}),'');assert.equal(lit(2,{A:false,B:true}),'');assert.equal(lit(2,{A:true,B:true}),'L');
for(const i of [3,4]){
 assert.equal(lit(i,{}),'');assert.equal(lit(i,{A:true}),'L');assert.equal(lit(i,{B:true}),'R');assert.equal(lit(i,{A:true,B:true}),'LR');
 const f=evaluate(STAGES[i].edges,{B:true}).flow;assert(f.has('return')&&f.has('feed2')&&f.has('out2')&&!f.has('feed1')&&!f.has('out1')&&!f.has('v3'));
}
assert(matches(STAGES[3],new Set(['R'])));assert(!matches(STAGES[3],new Set(['L','R'])));
assert(matches(STAGES[4],new Set(['L','R'])));assert(!matches(STAGES[4],new Set(['R'])));
for(const st of STAGES)for(let i=0;i<4;i++){const keys=Object.keys(st.start);const r=evaluate(st.edges,Object.fromEntries(keys.map((k,j)=>[k,!!(i&1<<j)])));assert(!r.short);}
console.log('All circuit states, goals and branch flow passed');
