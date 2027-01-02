import fs from 'node:fs'; import path from 'node:path'; import {installExternalPackage} from './skills/common/plugin-runtime/foundation/packages/install.ts'
import {computePackageDigest} from './skills/common/plugin-runtime/foundation/registry/digest.ts'
import {discoverPackages} from './skills/common/plugin-runtime/foundation/registry/discovery.ts'
const base=path.resolve(process.argv[2]), sourceRoot=base+'/source', installationRoot=base+'/installed', canonicalSource='https://example.invalid/t09', actorId='operator:t09'
const expectedDigest=computePackageDigest(sourceRoot), policy={operatorIds:new Set([actorId]),allowedSourceDigests:new Map([[canonicalSource,[expectedDigest]]]),verifiedAttestations:new Map()}
if(process.argv[3]!=='read'){
try {const result=installExternalPackage({sourceRoot,installationRoot,actorId,canonicalSource,expectedDigest,policy,trustEvidence:{method:'source_digest_allowlist',verifier:'test:t09'}});console.log('installed',result.contentDigest===expectedDigest)}
catch(e){console.log('failed',e.code,e.message);process.exitCode=1}}
const dirs=fs.readdirSync(installationRoot).filter(n=>!n.startsWith('.'))
const seen=discoverPackages({installationRoots:[installationRoot],trustPolicy:{trustedBuiltinRoots:[],allowedSourceDigests:new Map(dirs.map(n=>['local:'+installationRoot+'/'+n,[expectedDigest]])),verifiedAttestations:new Map(),verifierId:'test:t09'}})
console.log('seen',seen.length,seen.map(s=>s.manifest.id))
