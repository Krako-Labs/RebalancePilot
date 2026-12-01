import {test} from 'node:test';import assert from 'node:assert/strict';import {decide} from './core.mjs';
const x={weights:[6000,2000,2000],target:[4000,2000,4000],expectedBenefitBps:80,feeBps:20,slippageBps:10},p={minDriftBps:500,maxTurnoverBps:3000,maxAssetBps:7000};
test('conserved rebalance proposal',()=>{let r=decide(x,p);assert.equal(r.action,'REBALANCE_PROPOSAL');assert.equal(r.delta.reduce((a,b)=>a+b,0),0);assert.equal(r.turnover,2000);assert.equal(r.modeledNetBps,50)});
test('cost kills trade',()=>assert.equal(decide({...x,expectedBenefitBps:30},p).reason,'cost'));
test('turnover bound',()=>assert.equal(decide(x,{...p,maxTurnoverBps:1000}).reason,'turnover'));
test('target sum and cap',()=>{assert.equal(decide({...x,target:[5000,2000,4000]},p).reason,'invalid');assert.equal(decide({...x,target:[8000,1000,1000]},p).reason,'invalid')});
test('small drift skipped',()=>assert.equal(decide({...x,target:[5900,2000,2100]},p).reason,'turnover'));
