// Compare owner hypothetical benefit against both quote loss and conservative native gas proxy.
// Uses the same-block WHSK buy quote, not an independent oracle; cannot authorize a trade.
export function totalProxy(route,hskRoute,gasPriceWei,benefitBps){
 try{
  if(route?.status!=='WITHIN_QUOTE_BOUND'||hskRoute?.asset!=='WHSK'||hskRoute.status!=='WITHIN_QUOTE_BOUND'||!Number.isSafeInteger(benefitBps)||benefitBps<0||benefitBps>10000)throw Error();
  const [input,back,g1,g2,gp,hskIn,hskOut]=[route.inputUSDT,route.returnUSDT,route.gas,route.reverseGas,gasPriceWei,hskRoute.inputUSDT,hskRoute.assetRaw].map(BigInt);
  if([input,back,g1,g2,gp,hskIn,hskOut].some(x=>x<=0n))throw Error();
  const numerator=2n*(g1+g2)*gp*hskIn,gas=(numerator+hskOut-1n)/hskOut;
  const loss=input>back?input-back:0n,total=loss+gas,bps=(total*10000n+input-1n)/input;
  return {mode:'ROUNDTRIP_PLUS_GAS_PROXY',gasUSDTMinor:String(gas),quoteLossMinor:String(loss),totalCostBps:String(bps),benefitBps,screen:BigInt(benefitBps)>bps?'REVIEW_PROXY':'HOLD_COST_PROXY',action:'HOLD',execution:'NOT_AUTHORIZED'};
 }catch{return {mode:'COST_PROXY_UNAVAILABLE',action:'HOLD',execution:'NOT_AUTHORIZED'}}
}
