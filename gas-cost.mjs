// Convert conservative gas budget and quote shortfall to the same USDC minor unit.
const ceil=(n,d)=>(n+d-1n)/d;
export function allIn({fairOutRaw,outRaw,side,gasUnits,gasPriceWei,hskPrice,usdcPrice,valueMinor,maxCostBps}){
 try{
 const [fair,out,units,gp,h,u,value]=[fairOutRaw,outRaw,gasUnits,gasPriceWei,hskPrice,usdcPrice,valueMinor].map(BigInt);
 if([fair,out,units,gp,h,u,value].some(n=>n<=0n)||!['BUY','SELL'].includes(side)||!Number.isSafeInteger(maxCostBps)||maxCostBps<0||maxCostBps>10000)throw Error();
 // Quote gas estimate is NOT a wallet-specific transaction gas estimate. Apply a 2x scenario.
 const gasMinor=ceil(units*gp*2n*h*1000000n,u*10n**18n);
 const missing=fair>out?fair-out:0n;
 const shortfall=side==='SELL'?missing:ceil(missing*h*1000000n,u*10n**18n);
 const total=gasMinor+shortfall;
 return {action:total*10000n<=value*BigInt(maxCostBps)?'COST_BOUND_PROPOSAL':'HOLD',gasMinor:String(gasMinor),quoteShortfallMinor:String(shortfall),totalMinor:String(total),costBps:String(ceil(total*10000n,value)),execution:'NOT_AUTHORIZED',gasMode:'2x QUOTER GAS SCENARIO; NOT TRANSACTION ESTIMATE'};
 }catch{return {action:'HOLD',reason:'invalid-or-unknown-cost',execution:'NOT_AUTHORIZED'}}
}
