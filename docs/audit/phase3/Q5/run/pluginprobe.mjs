import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import assert from 'node:assert/strict'
import {PluginStateJournal} from './skills/nova/core/state/plugins.ts'
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'q5-plugin-'))
try {
const now=new Date().toISOString()
const registration={schemaVersion:'registration-provenance.v2',surface:'stage',registrationId:'test',package:{schemaVersion:'package-provenance.v2',package:{pluginId:'q5.demo',apiVersion:'pipeline-plugin-v2',packageVersion:'1.0.0',contentDigest:'sha256:'+'1'.repeat(64)},source:{type:'builtin',canonicalReference:'q5'},canonicalPath:dir,trustScope:'trusted_first_party',trustEvidence:{method:'builtin_allowlist',verifier:'q5',verifiedAt:now},resolvedAt:now}}
const journal=()=>new PluginStateJournal(path.join(dir,'state'),registration)
const input={namespace:'plugin.q5.demo.test',registration,entryType:'q5.test',payload:{n:1},idempotencyKey:'one'}
journal().append(input)
assert.equal(journal().append(input).sequence,1)
assert.throws(()=>journal().append({...input,namespace:'plugin.other.test'}),/NAMESPACE_DENIED/)
const empty={...input,entrySchemaVersion:'',idempotencyKey:'two'}
assert.equal(journal().append(empty).entrySchemaVersion,undefined)
assert.throws(()=>journal().append(empty),/PLUGIN_STATE_IDEMPOTENCY_CONFLICT/)
assert.equal(journal().project(input.namespace,0,(n,e)=>n+e.payload.n),2)
console.log('R26 missing deduplicated, foreign namespace denied, empty committed then conflict, projection 2')
}finally{fs.rmSync(dir,{recursive:true,force:true})}
