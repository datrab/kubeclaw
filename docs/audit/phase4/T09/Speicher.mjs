import {stablePromptJson as S} from './skills/common/plugins/prompt-contract/src/index.ts';
const input='a'.repeat(4_000_000), limit={maxBytes:4};
global.gc();
const before=process.memoryUsage().heapUsed;
let code;
try{S(input,limit)}catch(e){code=e.message}
const after=process.memoryUsage().heapUsed, maxRSSKiB=process.resourceUsage().maxRSS;
const next=Buffer.byteLength(S('ä',limit));
console.log({before,after,delta:after-before,maxRSSKiB,code,next})
