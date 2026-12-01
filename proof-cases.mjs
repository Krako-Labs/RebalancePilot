import {allIn} from './gas-cost.mjs';
export function proofCases(){
 return ['Gas within bound','Gas breaches bound','Unknown gas'].map((label,i)=>{
 const input={fairOutRaw:'1000000',outRaw:i===1?'990000':'1000000',side:'SELL',gasUnits:'100000',gasPriceWei:i===2?null:'1000000000',hskPrice:'100000000',usdcPrice:'100000000',valueMinor:'1000000',maxCostBps:100};
 return {label,input,baseline:'Quote-only cost within 100bps',guarded:allIn(input),evidenceMode:'SYNTHETIC_COST_SCENARIO'};
 });
}
