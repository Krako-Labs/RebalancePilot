import test from 'node:test';import assert from 'node:assert/strict';import {plan,costGuard} from './live.mjs';
test('different directions for different target',()=>{const v={riskyValue:50n,stableValue:50n};assert.equal(plan({...v,targetBps:6000}).action,'BUY');assert.equal(plan({...v,targetBps:4000}).action,'SELL')});
test('band and cap',()=>{const v={riskyValue:50n,stableValue:50n};assert.equal(plan({...v,targetBps:5000}).action,'HOLD');assert.equal(plan({...v,targetBps:9000}).action,'HOLD')});
test('cost bound exact',()=>{assert.equal(costGuard(10000n,9900n,100),true);assert.equal(costGuard(10000n,9899n,100),false);assert.equal(costGuard(0n,9900n,100),false)});

