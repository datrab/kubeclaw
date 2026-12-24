import {readFileSync} from 'node:fs';
import * as z from 'zod/v4';

const health = z.strictObject({healthz:z.boolean(),readyz:z.boolean()});
const state = z.strictObject({state:z.enum(['ready','pending','absent','stale','unknown']),
  refreshTime:z.iso.datetime({offset:true}).optional()});
const schema = {
  ops_secret_plan:z.strictObject({integration:z.literal('openai-mcp-tunnel'),template:z.literal('v1'),
    mount:z.literal('infra'),path:z.literal('openai/mcp-tunnel'),role:z.literal('eso-openai-tunnel'),
    entry:z.string().regex(/^https:\/\/[a-z0-9.-]+\.ts\.net\/ui\/vault\/secrets\/infra\/kv\/list\/openai\/$/),
    target:z.literal('platform-tunnel/openai-mcp-tunnel-runtime')}),
  ops_secret_status:z.strictObject({consumer:health,store:state,sync:state,
    bao:z.enum(['active','sealed','uninitialized','unreachable','unknown']),
    expiresAt:z.int().optional(),entry:z.enum(['present','missing','deleted','unknown']).optional(),version:z.int().positive().optional()}),
  ops_tunnel_check:health,
  ops_secret_apply:z.strictObject({result:z.literal('applied'),template:z.literal('v1')})
};
export const BRIDGE_TOOLS = Object.freeze(Object.keys(schema));
export function parseBridge(name, value) {
  if (!BRIDGE_TOOLS.includes(name)) throw Error('OPS_TOOL_FORBIDDEN');
  const parsed=schema[name].safeParse(value);
  if (!parsed.success) throw Error('OPS_BRIDGE_INVALID');
  return parsed.data;
}
export async function callBridge(name, signal) {
  if (!BRIDGE_TOOLS.includes(name)) throw Error('OPS_TOOL_FORBIDDEN');
  try {
    const key=readFileSync('/handshake/key','ascii');
    if (!/^[a-f0-9]{64}$/.test(key)) throw Error();
    const timeout=AbortSignal.timeout(35000);
    const res=await fetch('http://127.0.0.1:8765/mcp',{method:'POST',redirect:'error',
      signal:signal?AbortSignal.any([signal,timeout]):timeout,
      headers:{'Content-Type':'application/json','X-Ops-Bridge':key},
      body:JSON.stringify({id:1,jsonrpc:'2.0',method:'tools/call',params:{name,arguments:{}}})});
    if (!res.ok || Number(res.headers.get('content-length'))>8192) throw Error();
    const reply=await res.json();
    if (reply.id!==1 || reply.result.isError) throw Error();
    return parseBridge(name,JSON.parse(reply.result.content[0].text));
  } catch { throw Error('OPS_BRIDGE_UNAVAILABLE'); }
}
