import assert from 'node:assert/strict';
import {canStand} from './dist/town-data.mjs';
import {SKATE,SKATE_JOB,skateAvailable,newSkate,skateStep} from './dist/skate.mjs';
import {JOBS,freshJob,triggers,activate} from './dist/patrol-jobs.mjs';
assert.equal(skateAvailable({}),false);
assert.equal(skateAvailable({completed:true}),false,'saved clears must not expose the ramp at game start');
assert.equal(skateAvailable({porchReplaced:true,storyBlocked:true,job:SKATE_JOB}),false);
assert.equal(skateAvailable({porchReplaced:true,job:2}),false);
assert.equal(skateAvailable({porchReplaced:true}),false);
assert.equal(skateAvailable({porchReplaced:true,job:SKATE_JOB}),true);
assert.equal(skateAvailable({porchReplaced:true,completed:true}),true);
assert(canStand(SKATE.x,SKATE.z));
const job=freshJob(SKATE_JOB,0),board=newSkate();
let collected=false;
for(let i=0;i<220;i++)if(skateStep(board,1/60)==='fuse'){
 assert.equal(activate(job,triggers(job)[0],i/60),'collect');collected=true;
}
assert(collected,'normal jump must collect the fuse');
const finish=triggers(job)[0];
assert(canStand(finish.x,finish.z), 'the lighting device must be outside shop collision');
assert.equal(activate(job,finish,4),'clear');
console.log('Skate progression: hidden on fresh and saved starts, visible during fuse mission, playable through completion.');
