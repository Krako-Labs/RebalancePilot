import test from 'node:test';import assert from 'node:assert/strict';import {allIn} from './gas-cost.mjs';
const f=()=>({fairOutRaw:'1000000',outRaw:'1000000',side:'SELL',gasUnits:'100000',gasPriceWei:'1000000000',hskPrice:'100000000',usdcPrice:'100000000',valueMinor:'1000000',maxCostBps:100});
test('gas-inclusive result in USDC units',()=>{const r=allIn(f());assert.equal(r.gasMinor,'200');assert.equal(r.action,'COST_BOUND_PROPOSAL')});
test('quote-only baseline passes; total cost breaches bound',()=>{const r=allIn({...f(),outRaw:'990000'});assert.equal(r.totalMinor,'10200');assert.equal(r.action,'HOLD')});
test('buy token shortfall converted into stablecoin and unknown gas fails closed',()=>{const r=allIn({...f(),side:'BUY',fairOutRaw:'1000000000000000000',outRaw:'990000000000000000'});assert.equal(r.totalMinor,'10200');assert.equal(allIn({...f(),gasPriceWei:null}).action,'HOLD')});
