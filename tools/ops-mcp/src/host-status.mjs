import { HOST_TOOLS } from './access-policy.mjs';
import { get } from 'node:https';
import { isIPv4 } from 'node:net';
import { readFileSync } from 'node:fs';
import * as z from 'zod/v4';

const count = z.number().int().nonnegative();
const fs = z.strictObject({totalBytes:count, availableBytes:count, freeInodes:count, sameDeviceAsRoot:z.boolean()});
const state = z.enum(['active','inactive','failed','activating','deactivating','reloading','unknown']);
const schemas = {
  get_secrets_encryption_status: z.strictObject({enabled:z.boolean().nullable(), rotation:z.enum(['start','prepare','rotate','reencrypt_request','reencrypt_active','reencrypt_finished','unknown']), hashesMatch:z.boolean().nullable()}),
  get_host_resources: z.strictObject({logicalCPUs:count, MemTotal:count, MemAvailable:count, SwapTotal:count, SwapFree:count}),
  get_host_storage: z.strictObject({root:fs, k3s:fs.optional(), localPath:fs.optional()}),
  get_host_services: z.strictObject({'k3s.service':state,'tailscaled.service':state,'ssh.service':state,'systemd-timesyncd.service':state}),
  get_host_updates: z.strictObject({upgradable:count, rebootRequired:z.boolean(), source:z.literal('local-apt-cache')}),
  get_host_health: z.strictObject({uptimeSeconds:count,load:z.array(z.number().nonnegative()).length(3),failedUnits:count}),
};


export function validateSnapshot(tool, value) {
  if (!HOST_TOOLS.includes(tool)) throw new Error('OPS_TOOL_FORBIDDEN');
  const parsed = z.strictObject({sampledAt:count,status:z.literal('ok'),data:schemas[tool]}).safeParse(value);
  const age = Date.now()/1000 - parsed.data?.sampledAt;
  if (!parsed.success || !(age >= -5 && age < 180)) throw new Error('HOST_STATUS_UNAVAILABLE');
  return parsed.data;
}

export async function readHost(tool, address, signal, directory='/etc/ops-host', port=9444) {
  if (!HOST_TOOLS.includes(tool) || !isIPv4(address) ||
      !/^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|100\.(6[4-9]|[78]\d|9\d|1[01]\d|12[0-7])\.|127\.)/.test(address))
    throw new Error('HOST_ENDPOINT_INVALID');
  try {
    const load = file => readFileSync(directory+'/'+file);
    const deadline = AbortSignal.timeout(4500);
    const body = await new Promise((resolve,reject) => {
      get({hostname:address, port, path:'/v1/'+tool, agent:false, minVersion:'TLSv1.3',
        rejectUnauthorized:true, ca:load('ca.crt'), cert:load('tls.crt'), key:load('tls.key'),
        signal:signal ? AbortSignal.any([signal,deadline]) : deadline}, res => {
        const chunks = [];
        let size = 0;
        res.on('error',reject);
        if (res.statusCode !== 200) { res.destroy(); reject(new Error()); return; }
        res.on('data', chunk => {
          size += chunk.length;
          if (size > 8192) res.destroy(new Error());
          else chunks.push(chunk);
        });
        res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      }).on('error',reject);
    });
    return validateSnapshot(tool,JSON.parse(body));
  } catch { throw new Error('HOST_STATUS_UNAVAILABLE'); }
}
