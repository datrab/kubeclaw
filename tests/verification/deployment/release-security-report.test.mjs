import { assessVendor } from '../../../scripts/updates/vendor-image-policy.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { scanInventory, readScan, securityMarkdown, blocksRelease } from '../../../scripts/updates/security-report.mjs';

const reference = `example/image@sha256:${'a'.repeat(64)}`;
const item = { reference, sources: ['releases/ops-images.json:images.ops-mcp'], categories: ['Selected release'] };
function fixture(t, overrides = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'release-security-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, `${'a'.repeat(64)}.json`);
  fs.writeFileSync(file, JSON.stringify({ SchemaVersion: 2, ArtifactType: 'container_image',
    Metadata: { RepoDigests: [reference] }, Results: [], ...overrides }));
  return { dir, file };
}
const findings = [{ VulnerabilityID: 'CVE-test', Severity: 'CRITICAL', PkgName: 'pkg', InstalledVersion: '1.0', FixedVersion: '1.1' },
  { VulnerabilityID: 'CVE-unfixed', Severity: 'HIGH', PkgName: 'pkg2', InstalledVersion: '2.0', Status: 'affected' }];

test('local acceptance binds the report to the inspected image ID and rejects missing or mismatched identity', t => {
  const localImageId = `sha256:${'a'.repeat(64)}`;
  const local = { ...item, reference: 'pr-image:local', localImageId, role: 'archviewer' };
  const { dir, file } = fixture(t, { Metadata: { ImageID: localImageId } });
  assert.equal(readScan(local, dir, 0).status, 'clean');
  for (const Metadata of [{}, { ImageID: `sha256:${'b'.repeat(64)}` }, { RepoDigests: [reference] }]) {
    fs.writeFileSync(file, JSON.stringify({ SchemaVersion: 2, ArtifactType: 'container_image', Metadata, Results: [] }));
    assert.equal(readScan(local, dir, 0).status, 'error');
  }
});

test('real inventory includes production overrides and deduplicates shared images without losing owners', () => {
  const inventory = scanInventory(process.cwd());
  assert.deepEqual(inventory.errors, []);
  assert.ok(inventory.images.some(x => x.sources.includes('versions.json:postgresqlProduction.image')));
  assert.ok(inventory.images.some(x => x.sources.includes('versions.json:litellmProduction.image')));
  assert.equal(inventory.images.filter(x => x.sources.some(s => s.startsWith('releases/runtime-images.json:'))).length, 10);
  const node = inventory.images.find(x => x.sources.includes('versions.json:buildArgs.OPS_NODE_BASE'));
  assert.ok(node.sources.includes('versions.json:buildArgs.OPS_MCP_NODE_BASE'));
  assert.equal(new Set(inventory.images.map(x => x.reference)).size, inventory.images.length);
});

test('completed vulnerable and clean scans differ from failed, missing, malformed and wrong-digest reports', t => {
  const {dir,file} = fixture(t, { Results: [{Target:'node_modules/pkg/package.json', Type:'node-pkg', Vulnerabilities: findings}] });
  const result = readScan(item, dir, 1);
  assert.equal(result.status, 'vulnerable');
  assert.equal(result.findings[0].fixed, '1.1');
  assert.equal(result.findings[1].fixed, null);
  assert.equal(result.findings[0].target, 'node_modules/pkg/package.json');
  assert.equal(readScan(item, dir, null).status, 'error');
  fs.writeFileSync(file, JSON.stringify({SchemaVersion:2, ArtifactType:'container_image', Metadata:{RepoDigests:[reference]}, Results:[]}));
  assert.equal(readScan(item, dir, 0).status, 'clean');
  assert.equal(readScan(item, dir, 1).status, 'error');
  assert.equal(readScan({...item, reference:reference.replaceAll('a'.repeat(64),'b'.repeat(64))},dir,0).status,'error');
  const data = JSON.parse(fs.readFileSync(file)); data.Metadata.RepoDigests = [`other@sha256:${'b'.repeat(64)}`];
  fs.writeFileSync(file,JSON.stringify(data));
  assert.equal(readScan(item,dir,0).status,'error');
  fs.writeFileSync(file,'{'); assert.equal(readScan(item,dir,0).status,'error');
  fs.unlinkSync(file); assert.equal(readScan(item,dir,0).status,'error');
});

test('actionable report preserves unfixed findings, source paths and errors, and bounds the issue with a full-report pointer', t => {
  const {dir} = fixture(t, {Results:[{Target:'pkg',Type:'node-pkg',Vulnerabilities:findings}]});
  const image=readScan(item,dir,1);
  const plan={generatedAt:'2026-10-26',runUrl:'https://github.com/datrab/kubeclaw/actions/runs/1',errors:['Missing release'],images:[image,{...item,status:'error',error:'Network failed',findings:[]}]};
  const body=securityMarkdown(plan);
  for(const text of ['1.0','1.1','CVE-test','No published fix','Missing release','Network failed','releases/ops-images.json:images.ops-mcp','promote the verified receipt']) assert.ok(body.includes(text),text);
  const large={...plan,images:[{...image,findings:Array.from({length:2000},(_,i)=>({...image.findings[0],package:`package-${i}`}))}]};
  const bounded=securityMarkdown(large,{limit:55000});
  assert.ok(bounded.length<55000);
  assert.match(bounded,/update-plan.md/);
  assert.ok(securityMarkdown(large).includes('package-1999'));
});


test('gate exempts only unfixed findings and re-blocks when a fix appears', t => {
  const {dir,file} = fixture(t, {Results:[{Vulnerabilities:[findings[1]]}]});
  let image = readScan(item,dir,1);
  assert.equal(image.status,'vulnerable');
  assert.equal(image.findings.length,1);
  assert.equal(blocksRelease(image),false);
  assert.match(securityMarkdown({images:[image],errors:[]}),/non-blocking/);
  const data = JSON.parse(fs.readFileSync(file));
  data.Results[0].Vulnerabilities.push(findings[0]);
  fs.writeFileSync(file,JSON.stringify(data));
  image = readScan(item,dir,1);
  assert.equal(blocksRelease(image),true);
  assert.equal(image.findings.length,2);
  assert.equal(blocksRelease(readScan(item,dir,2)),true);
  fs.unlinkSync(file);
  assert.equal(blocksRelease(readScan(item,dir,0)),true);
  assert.equal(blocksRelease({...item,status:'clean',findings:[]}),false);
});


test('gate CLI distinguishes deferred findings, blocking findings and scanner errors', t => {
  const {dir,file} = fixture(t, {Results:[{Vulnerabilities:[findings[1]]}]});
  const run = code => spawnSync(process.execPath, ['scripts/updates/security-gate.mjs',reference,dir,String(code)], {encoding:'utf8'});
  assert.equal(run(1).status,0);
  assert.match(run(1).stdout,/1 without published fix/);
  assert.equal(run(2).status,2);
  const data = JSON.parse(fs.readFileSync(file));
  data.Results[0].Vulnerabilities.push(findings[0]);
  fs.writeFileSync(file,JSON.stringify(data));
  assert.equal(run(1).status,1);
  fs.unlinkSync(file);
  assert.equal(run(0).status,2);
});

test('upstream exception matches exact unchanged findings and never masks owned fixes or baseline failures', async () => {
  const {deferInheritedOpenclaw,usesOpenclaw}=await import('../../../scripts/updates/upstream-security-policy.mjs');
  const upstreamFinding={id:'CVE-base',package:'upstream-lib',installed:'1',severity:'HIGH',fixed:'2',type:'node-pkg',target:'Node.js',packagePath:'app/node_modules/upstream-lib/package.json'};
  const upstream={reference:'pinned-openclaw@sha256:base',status:'vulnerable',findings:[upstreamFinding]};
  const image={status:'vulnerable',findings:[{...upstreamFinding},{...upstreamFinding,packagePath:'opt/our-plugin/node_modules/upstream-lib/package.json'}]};
  const result=deferInheritedOpenclaw(image,upstream);
  assert.equal(result.findings.length,2);
  assert.equal(result.findings[0].deferredReason,'retained-openclaw-upstream');
  assert.equal(result.findings[1].deferredReason,undefined);
  assert.equal(blocksRelease(result),true);
  assert.equal(blocksRelease({...result,findings:[result.findings[0]]}),false);
  assert.equal(blocksRelease(deferInheritedOpenclaw(image,{status:'error',error:'missing',findings:[]})),true);
  assert.equal(usesOpenclaw(`ghcr.io/datrab/kubeclaw-prism-agent@sha256:${'a'.repeat(64)}`),true);
  assert.equal(usesOpenclaw(`ghcr.io/datrab/kubeclaw-prism-worker@sha256:${'a'.repeat(64)}`),false);
});

test('both local Ops candidates report unfixed HIGH and CRITICAL as advisory and reject fixes or scan errors', t => {
  const id = 'sha256:' + 'a'.repeat(64);
  const {dir,file} = fixture(t, {Metadata:{ImageID:id}});
  for (const role of ['kubeclaw-ops-mcp','kubeclaw-codex-ops']) {
    const run = code => spawnSync(process.execPath, ['scripts/updates/security-gate.mjs','--local',role,'candidate:local',id,dir,String(code)], {encoding:'utf8'});
    const data = JSON.parse(fs.readFileSync(file));
    data.Results = [{Vulnerabilities:[findings[1],{...findings[0],FixedVersion:'  '}]}];
    fs.writeFileSync(file,JSON.stringify(data));
    const result = run(1);
    assert.equal(result.status,0,result.stderr);
    assert.match(result.stdout,/2 without published fix \(advisory only\)/);
    const image = readScan({...item,localImageId:id},dir,1);
    assert.match(securityMarkdown({images:[image],errors:[]}),/\| 0 \| 2 \| 0 \| Non-blocking/);
    assert.equal(run(2).status,2);
    data.Results[0].Vulnerabilities[1].FixedVersion='1.1';
    fs.writeFileSync(file,JSON.stringify(data));
    assert.equal(run(1).status,1);
  }
});

function vendorFixture() {
  const reference = JSON.parse(fs.readFileSync('versions.json')).automation.renovate;
  const digest = reference.split('@')[1];
  const image = { reference, status:'vulnerable', categories:['CI / test'], sources:['versions.json:automation.renovate'],
    findings:[{ severity:'HIGH', id:'CVE-2026-11111', package:'tar', installed:'1', fixed:'2' },
      { severity:'CRITICAL', id:'CVE-2026-22222', package:'headers', installed:'1', fixed:null }] };
  const get = ({ latest = digest, pinned = digest, id = 'CVE-2026-33333', age = 0 } = {}) => async url => {
    if (url.endsWith('known_exploited_vulnerabilities.json')) return Response.json({
      count:1, dateReleased:new Date(Date.now()-age).toISOString(), vulnerabilities:[{cveID:id}],
    });
    const name = url.split('/').at(-1);
    return Response.json({name, tag_status:'active', digest:name === 'latest' ? latest : pinned});
  };
  return {image, get};
}

test('a verified vendor image is advisory only until the stable or pinned digest changes', async () => {
  const {image,get} = vendorFixture();
  const result = await assessVendor(image,get());
  assert.equal(blocksRelease(result),false);
  assert.equal(result.findings[0].deferredReason,'current-vendor-image');
  assert.equal(result.findings[1].deferredReason,undefined);
  assert.match(securityMarkdown({images:[result],errors:[]}),/Advisory - current vendor image/);
  const different = 'sha256:' + 'b'.repeat(64);
  for (const options of [{latest:different},{pinned:different}])
    assert.equal(blocksRelease(await assessVendor(image,get(options))),true);
  assert.equal(blocksRelease(image),true);
});

test('known exploitation, unknown identifiers and missing verification cannot bypass the gate', async () => {
  const {image,get} = vendorFixture();
  const kev = await assessVendor(image,get({id:image.findings[0].id}));
  assert.equal(kev.findings[0].riskReview,'CISA KEV');
  assert.equal(blocksRelease(kev),true);
  const unknown = {...image,findings:[{...image.findings[0],id:'GHSA-test'}]};
  assert.equal(blocksRelease(await assessVendor(unknown,get())),true);
  for (const lookup of [get({age:8*86400000}),get({latest:'invalid'}),async () => { throw Error('offline'); }]) {
    const failed = await assessVendor(image,lookup);
    assert.equal(failed.status,'error');
    assert.equal(blocksRelease(failed),true);
  }
});

test('vendor policy never covers local builds, selected releases, other digests or scanner errors', async () => {
  const {image,get} = vendorFixture();
  for (const delta of [{status:'error'}, {localImageId:'sha256:'+'a'.repeat(64)},
    {categories:['Build input']}, {categories:['Selected release']},
    {reference:image.reference.replace(/@.*/, '@sha256:'+'a'.repeat(64))},
    {reference:image.reference.replace('renovate/renovate','example/renovate')}]) {
    const candidate = {...image,...delta};
    assert.equal(await assessVendor(candidate,get()),candidate);
    assert.equal(blocksRelease(candidate),true);
  }
});

test('Tailscale requires agreement between chart, versioned image and digest', async () => {
  const {image,get} = vendorFixture();
  const reference = JSON.parse(fs.readFileSync('versions.json')).infrastructure.tailscaleOperator;
  const [tag,digest] = reference.split(':v')[1].split('@');
  const lookup = newer => async url => {
    if (url.endsWith('index.yaml')) return new Response('tailscale-operator:\n  - apiVersion: v2\n    version: '+tag+'\n    appVersion: v'+tag+'\n');
    if (url.includes('page_size')) return Response.json({results:[{name:'v'+tag},{name:newer?'v999.0.0':'unstable-v999.0.0'}]});
    return get({pinned:digest})(url);
  };
  assert.equal(blocksRelease(await assessVendor({...image,reference},lookup(false))),false);
  assert.equal(blocksRelease(await assessVendor({...image,reference},lookup(true))),true);
});
