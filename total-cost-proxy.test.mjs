import test from 'node:test';import assert from 'node:assert/strict';import {totalProxy as f} from './total-cost-proxy.mjs';
const r={status:'WITHIN_QUOTE_BOUND',inputUSDT:'1000000',returnUSDT:'994000',gas:'100000',reverseGas:'100000'},h={asset:'WHSK',status:'WITHIN_QUOTE_BOUND',inputUSDT:'1000000',assetRaw:'10000000000000000000'};
test('quote-only pass becomes hold after roundtrip gas',()=>{const x=f(r,h,'500000000000',100);assert.equal(x.gasUSDTMinor,'20000');assert.equal(x.totalCostBps,'260');assert.equal(x.screen,'HOLD_COST_PROXY')});
test('missing gas or bad route fails closed',()=>{assert.equal(f(r,null,'1',100).mode,'COST_PROXY_UNAVAILABLE');assert.equal(f(r,h,'0',100).mode,'COST_PROXY_UNAVAILABLE')});
test('proxy pass is not authorization',()=>{assert.equal(f(r,h,'500000000000',300).screen,'REVIEW_PROXY');assert.equal(f(r,h,'500000000000',300).action,'HOLD')});
