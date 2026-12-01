import {block,quote,price,WHSK,USDC,HSK_FEED,USDC_FEED} from './hsk-read.mjs';
import {pathToFileURL} from 'node:url';
export function plan({riskyValue,stableValue,targetBps,bandBps=200,maxTurnoverBps=2000}){
 if(![targetBps,bandBps,maxTurnoverBps].every(Number.isSafeInteger)||targetBps<0||targetBps>10000||bandBps<0||maxTurnoverBps<0||maxTurnoverBps>10000)return {action:'HOLD',reason:'policy'};
 const total=riskyValue+stableValue;if(total<=0n||riskyValue<0n||stableValue<0n)return {action:'HOLD',reason:'balance'};
 const delta=total*BigInt(targetBps)/10000n-riskyValue,amount=delta<0n?-delta:delta;
 if(!amount||amount*10000n<total*BigInt(bandBps))return {action:'HOLD',reason:'no-trade band'};
 if(amount*10000n>total*BigInt(maxTurnoverBps))return {action:'HOLD',reason:'turnover cap'};
 return {action:delta>0n?'BUY':'SELL',valueMinor:String(amount)};
}
export function costGuard(fair,out,maxCostBps){if(fair<=0n||out<=0n||!Number.isSafeInteger(maxCostBps)||maxCostBps<0||maxCostBps>10000)return false;return out*10000n>=fair*BigInt(10000-maxCostBps)}
export function observe(){const b=block(),h=price(HSK_FEED,b.number),u=price(USDC_FEED,b.number),now=Math.floor(Date.now()/1000),p=BigInt(h.answer),s=BigInt(u.answer);const position=1000n*10n**18n,stable=50n*10n**6n,risk=position*p*10n**6n/(s*10n**18n);const result={mode:'LIVE_READ_ONLY + HYPOTHETICAL PORTFOLIO',block:b.number,hash:b.hash,at:new Date().toISOString(),hypothetical:{whskRaw:String(position),usdcRaw:String(stable)},oracle:{h,u},plans:[],execution:'NOT_AUTHORIZED'};
 // This is a two-asset allocation, not proof of a multi-asset route or actual investment returns.
 for(const targetBps of [4000,6000,8000]){const v=plan({riskyValue:risk,stableValue:stable,targetBps});if(v.action==='HOLD'){result.plans.push({targetBps,...v});continue}
 const buy=v.action==='BUY',a=buy?BigInt(v.valueMinor):BigInt(v.valueMinor)*s*10n**18n/(p*10n**6n);const fair=buy?a*s*10n**18n/(p*10n**6n):a*p*10n**6n/(s*10n**18n);
 const q=quote(buy?USDC:WHSK,buy?WHSK:USDC,a,b.number);const fresh=h.updated<=now&&u.updated<=now&&now-h.updated<=3600&&now-u.updated<=86400;result.plans.push({targetBps,...v,quote:q,fairOutRaw:String(fair),decision:fresh&&costGuard(fair,BigInt(q.outRaw),100)?'COST_BOUND_PROPOSAL':'HOLD_ORACLE_OR_COST',gasCostExcluded:true});}
 return result}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)console.log(JSON.stringify(observe(),null,2));
