// Hypothetical marked values, not observed holdings or guaranteed valuation.
const assets=['USDT','WHSK','WETH','WBTC'];
export function cashOnlyPlan(values,targets,bandBps=100){
 if(!Number.isSafeInteger(bandBps)||bandBps<0||bandBps>10000||!assets.every(a=>Number.isSafeInteger(values[a])&&values[a]>=0&&Number.isSafeInteger(targets[a])&&targets[a]>=0)||assets.reduce((s,a)=>s+targets[a],0)!==10000)throw Error('invalid portfolio');
 const total=assets.reduce((s,a)=>s+BigInt(values[a]),0n);if(total<=0n)throw Error('empty');
 const target=a=>total*BigInt(targets[a])/10000n;let cash=BigInt(values.USDT)-target('USDT');if(cash<0n)cash=0n;
 const before=String(assets.reduce((s,a)=>{const d=BigInt(values[a])*10000n-total*BigInt(targets[a]);return s+(d<0n?-d:d)},0n)/total);
 const items=assets.slice(1).map(asset=>({asset,delta:target(asset)-BigInt(values[asset])})).sort((a,b)=>a.delta===b.delta?0:a.delta>b.delta?-1:1);
 const orders=[];for(const {asset,delta} of items){if(delta<=0n||delta*10000n<=total*BigInt(bandBps)||!cash)continue;const amount=delta<cash?delta:cash;orders.push({asset,inputUSDT:String(amount)});cash-=amount;}
 return {mode:'HYPOTHETICAL_MARKS_CASH_ONLY',values,targets,bandBps,beforeL1DriftBps:before,orders,unallocatedCashExcessRaw:String(cash),execution:'NOT_AUTHORIZED'};
}
