const hold=reason=>({action:'HOLD',reason,mode:'SIMULATION'});
// Owner-specified linear drift penalty, not a forecast of profit. One-way drift
// is half L1 distance; fee and impact apply to each bought AND sold leg.
export function evaluate({assets,weights,target,quotes,policy,now}){
 if(!Array.isArray(assets)||assets.length<2||assets.length>12||new Set(assets).size!==assets.length||assets.some(a=>typeof a!=='string'||!a)||!Array.isArray(weights)||!Array.isArray(target)||!Array.isArray(quotes)||weights.length!==assets.length||target.length!==assets.length||quotes.length!==assets.length||!policy)return hold('shape');
 const values=[now,...weights,...target,policy.minDrift,policy.maxTurnover,policy.maxAsset,policy.driftPenaltyBps,policy.fixedCostBps,policy.maxAge,policy.maxLegCostBps];
 if(!values.every(v=>Number.isSafeInteger(v)&&v>=0)||[...weights,...target].some(v=>v>10000)||weights.reduce((s,v)=>s+v,0)!==10000||target.reduce((s,v)=>s+v,0)!==10000||target.some(v=>v>policy.maxAsset)||policy.driftPenaltyBps>10000||policy.maxLegCostBps>10000)return hold('invalid');
 const delta=target.map((v,i)=>v-weights[i]);const drift=delta.reduce((s,v)=>s+Math.max(0,v),0);
 if(!drift||drift<policy.minDrift||drift>policy.maxTurnover)return hold('no-trade-band-or-cap');
 let costNumerator=0n;
 for(let i=0;i<assets.length;i++){if(!delta[i])continue;const q=quotes[i];if(!q||q.asset!==assets[i]||q.side!==(delta[i]>0?'BUY':'SELL')||q.sizeBps!==Math.abs(delta[i])||![q.at,q.feeBps,q.impactBps,q.capacityBps].every(v=>Number.isSafeInteger(v)&&v>=0)||q.at>now||now-q.at>policy.maxAge||q.capacityBps<q.sizeBps||q.feeBps>policy.maxLegCostBps||q.impactBps>policy.maxLegCostBps||q.feeBps+q.impactBps>policy.maxLegCostBps)return hold('quote');costNumerator+=BigInt(q.sizeBps)*BigInt(q.feeBps+q.impactBps)}
 const benefit=Number(BigInt(drift)*BigInt(policy.driftPenaltyBps)/10000n);
 const cost=Number((costNumerator+9999n)/10000n)+policy.fixedCostBps;
 if(benefit<=cost)return {...hold('uneconomic'),modeledBenefitBps:benefit,modeledCostBps:cost};
 return {action:'REBALANCE_PROPOSAL',mode:'SIMULATION',delta,drift,modeledBenefitBps:benefit,modeledCostBps:cost,netPolicyUtilityBps:benefit-cost,execution:'NOT_AUTHORIZED'};
}
export const fixture=()=>({assets:['A','B','C'],weights:[6000,2000,2000],target:[4000,2000,4000],now:100,quotes:[{asset:'A',side:'SELL',sizeBps:2000,at:99,feeBps:20,impactBps:10,capacityBps:3000},null,{asset:'C',side:'BUY',sizeBps:2000,at:99,feeBps:20,impactBps:10,capacityBps:3000}],policy:{minDrift:500,maxTurnover:3000,maxAsset:7000,driftPenaltyBps:300,fixedCostBps:2,maxAge:5,maxLegCostBps:200}});
