import test from 'node:test';import assert from 'node:assert/strict';import {shortlist,reconcile,parseAction} from './allocation-agent.mjs';
const rows=[{asset:'WETH',inputUSDT:'1000000',status:'WITHIN_QUOTE_BOUND',lossBps:61,fee:3000},{asset:'WETH',inputUSDT:'1000000',status:'WITHIN_QUOTE_BOUND',lossBps:80,fee:500}];
test('same input different owner benefit changes screen not authorization',()=>{assert.equal(shortlist(rows,'WETH',30).screen,'HOLD');const s=shortlist(rows,'WETH',100);assert.equal(s.screen,'REVIEW_QUOTE');assert.equal(s.best.lossBps,61);assert.equal(reconcile(s,'REVIEW_QUOTE').action,'HOLD')});
test('missing or mismatched size and model output fail closed',()=>{const s=shortlist([{...rows[0],inputUSDT:'1'}],'WETH',100);assert.equal(s.screen,'HOLD');assert.equal(reconcile(s,'REVIEW_QUOTE').ai,'REJECTED_MODEL_OUTPUT')});

test('strict structured response rejects malformed or extra fields',()=>{assert.equal(parseAction('{"action":"HOLD"}'),'HOLD');assert.equal(parseAction('{"action":"REVIEW_QUOTE"}'),'REVIEW_QUOTE');assert.equal(parseAction('{"action":"HOLD","pay":true}'),null);assert.equal(parseAction('```json'),null);});
