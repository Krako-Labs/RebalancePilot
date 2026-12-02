import {check as checkQuoteBlock} from './quote-block-check.mjs';
import {totalProxy} from './total-cost-proxy.mjs';
import {cashOnlyPlan} from './cash-only-plan.mjs';import {gasScenario} from './native-gas.mjs';import {rpc} from './hsk-read.mjs';
import {run as observe} from './usdt-universe.mjs';import {pathToFileURL} from 'node:url';
export function shortlist(results,asset,benefitBps){
 if(!['WHSK','WETH','WBTC'].includes(asset)||!Number.isSafeInteger(benefitBps)||benefitBps<0||benefitBps>10000)throw Error('policy');
 const routes=results.filter(r=>r.asset===asset&&r.inputUSDT==='1000000'&&r.status==='WITHIN_QUOTE_BOUND'&&Number.isSafeInteger(r.lossBps)&&r.lossBps>=0).sort((a,b)=>a.lossBps-b.lossBps||a.fee-b.fee);
 const best=routes[0]??null;
 return {asset,benefitBps,best,screen:best&&benefitBps>best.lossBps?'REVIEW_QUOTE':'HOLD',action:'HOLD',reason:'Gas, independent valuation and complete allocation unverified',execution:'NOT_AUTHORIZED'};
}
export function reconcile(s,raw){return {...s,ai:raw===s.screen?'MATCHES_SCREEN':'REJECTED_MODEL_OUTPUT',action:'HOLD',execution:'NOT_AUTHORIZED'}}
export function parseAction(raw){try{const v=JSON.parse(raw);return v&&Object.keys(v).length===1&&['HOLD','REVIEW_QUOTE'].includes(v.action)?v.action:null;}catch{return null;}}
export async function run(){
 const evidence=observe();let gp;try{gp=rpc('eth_gasPrice')}catch{}
 const portfolio=cashOnlyPlan({USDT:4000000,WHSK:2000000,WETH:1000000,WBTC:1000000},{USDT:2500,WHSK:2500,WETH:2500,WBTC:2500});
 const cashPlan=portfolio.orders.map(o=>{const s=shortlist(evidence.results,o.asset,100);const exact=s.best?.inputUSDT===o.inputUSDT?s.best:null;return {...o,quote:exact,gas:gasScenario(exact?.gas,gp),action:'HOLD',execution:'NOT_AUTHORIZED'}});
 const cases=[shortlist(evidence.results,'WETH',30),shortlist(evidence.results,'WETH',100)];
 const out=[];for(const s of cases){const r=await fetch('http://127.0.0.1:11434/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'gemma3:4b',prompt:'Compare hypothetical policy benefit bps with measured quote-only roundtrip loss bps. If benefit strictly exceeds loss and a route exists reply REVIEW_QUOTE; otherwise HOLD. Never authorize trade. '+JSON.stringify({benefitBps:s.benefitBps,lossBps:s.best?.lossBps??null}),stream:false,format:{type:'object',properties:{action:{type:'string',enum:['HOLD','REVIEW_QUOTE']}},required:['action'],additionalProperties:false},options:{temperature:0,num_predict:48}}),signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error('model HTTP');const v=await r.json();if(v.model!=='gemma3:4b'||v.done!==true)throw Error('model');out.push({raw:v.response,model:v.model,decision:{...reconcile(s,parseAction(v.response)),costProxy:totalProxy(s.best,shortlist(evidence.results,'WHSK',100).best,gp,s.benefitBps)}});}
 return {mode:'LIVE QUOTE / HYPOTHETICAL POLICY SCREEN',block:evidence.block,hash:evidence.hash,quoteBlockCheck:checkQuoteBlock(evidence.block,evidence.hash),portfolio:{...portfolio,orders:cashPlan},gasPriceWei:gp??null,results:out,limit:'One USDT probe, not portfolio value or executable allocation. Roundtrip cost is a screening proxy, not one-way cost. Gas unverified. No trade.'};
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)console.log(JSON.stringify(await run(),null,2));
