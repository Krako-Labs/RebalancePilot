export function decide(x,p){
 if(!Array.isArray(x.weights)||!Array.isArray(x.target)||x.weights.length<2||x.weights.length!==x.target.length)return {action:'HOLD',reason:'shape'};
 const all=[...x.weights,...x.target,x.expectedBenefitBps,x.feeBps,x.slippageBps,p.minDriftBps,p.maxTurnoverBps,p.maxAssetBps];
 if(!all.every(v=>Number.isSafeInteger(v)&&v>=0)||x.weights.reduce((s,v)=>s+v,0)!==10000||x.target.reduce((s,v)=>s+v,0)!==10000||x.target.some(v=>v>p.maxAssetBps))return {action:'HOLD',reason:'invalid'};
 const delta=x.target.map((v,i)=>v-x.weights[i]),turnover=delta.reduce((s,v)=>s+Math.max(0,v),0);
 if(turnover===0||turnover<p.minDriftBps||turnover>p.maxTurnoverBps)return {action:'HOLD',reason:'turnover'};
 if(x.expectedBenefitBps<=x.feeBps+x.slippageBps)return {action:'HOLD',reason:'cost'};
 return {action:'REBALANCE_PROPOSAL',delta,turnover,modeledNetBps:x.expectedBenefitBps-x.feeBps-x.slippageBps};
}
