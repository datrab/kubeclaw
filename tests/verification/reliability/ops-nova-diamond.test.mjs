import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { readPipelineAudit } from '../../../skills/nova/pipeline.ts';

// Real Core, local delivery checks and file observer. No gateway, cluster or agent claims.
test('Ops Nova diamond dispatch and observer reconciliation', { timeout: 90000 }, async () => {
  const repo = path.resolve(import.meta.dirname, '../../..');
  const parent = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'nova-diamond-'));
  const run = 'ops-test-diamond';
  const root = path.join(parent, run);
  const read = name => fs.readFileSync(path.join(root, name), 'utf8');
  const put = (name, data) => fs.writeFileSync(path.join(root, name), JSON.stringify(data)+'\n', {flag:'wx',mode:0o600});
  const hash = data => createHash('sha256').update(data).digest('hex');
  try {
    execFileSync(process.execPath, ['docs/use/workflows/examples/local-core.mjs','prepare',root], {cwd:repo});
    const template = JSON.parse(read('success.pipeline.json')).stages[0];
    const stage = (id, dependsOn) => ({...template, id, dependsOn, input:{...template.input,moduleId:id}});
    put('pipeline.json', {schemaVersion:'pipeline-definition.v2',id:'pipeline:ops-diamond',maxConcurrency:2,
      stages:[stage('base',[]),stage('left',['base']),stage('right',['base']),stage('join',['left','right'])]});
    put('approved.json', {run,'platform.json':hash(read('platform.json')),'pipeline.json':hash(read('pipeline.json'))});
    // Relocate only the two container paths for this temporary CI workspace.
    const source = fs.readFileSync(path.join(repo,'tools/ops-mcp/src/nova-command.txt'),'utf8')
      .replace("'/home/node/.openclaw/workspace/ops-tests/'", JSON.stringify(parent+'/'))
      .replaceAll('file:///app/skills/pipeline.ts',pathToFileURL(path.join(repo,'skills/nova/pipeline.ts')).href);
    const call = action => JSON.parse(execFileSync(process.execPath,
      ['--input-type=module','--eval',source,'--',action,run],{cwd:repo,encoding:'utf8',timeout:15000}));
    assert.equal(call('status').state,'prepared');
    assert.equal(call('start').state,'starting');
    const deadline = Date.now()+60000;
    let state;
    do {
      await sleep(500);
      state = call('status').state;
    } while (['starting','running'].includes(state) && Date.now()<deadline);
    assert.equal(state,'succeeded');
    const {events} = readPipelineAudit(path.join(root,'state','runs','v2-'+hash(run)),run);
    const seq = (stageId,type) => {
      const entries = events.filter(e=>e.identity.stageId===stageId && e.type===type);
      assert.equal(entries.length,1,stageId+' '+type);
      return entries[0].sequence;
    };
    const middle = ['left','right'];
    const starts = middle.map(id=>seq(id,'stage.started'));
    const ends = middle.map(id=>seq(id,'stage.succeeded'));
    assert(seq('base','stage.succeeded')<Math.min(...starts));
    assert(Math.max(...starts)<Math.min(...ends),'serial dispatch');
    assert(Math.max(...ends)<seq('join','stage.started'));
    const observed = call('evidence');
    assert(events.length>0);
    console.log('Ops diamond event counts', JSON.stringify(observed));
    assert.deepEqual(observed,{state:'succeeded',evidence:{source:events.length,observed:events.length,
      unexpected:0,duplicates:0,changed:0,missing:0}});
    const file = 'telemetry/records/store.json';
    const store = JSON.parse(read(file));
    const index = store.records.findIndex(r=>r.owner===run && r.stream==='telemetry/plugin-events');
    const next = store.records.findIndex((r,i)=>i>index && r.owner===run && r.stream==='telemetry/plugin-events');
    assert(index>=0 && next>index);
    const check = () => {
      fs.writeFileSync(path.join(root,file),JSON.stringify(store));
      return call('evidence').evidence;
    };
    const swap = () => { [store.records[index],store.records[next]]=[store.records[next],store.records[index]]; };
    swap();
    assert.deepEqual(check(),{...observed.evidence,changed:1});
    swap();
    store.records.push(structuredClone(store.records[index]));
    assert.deepEqual(check(),{...observed.evidence,observed:events.length+1,duplicates:1});
    store.records.pop();
    const original = store.records[index].payload.event.type;
    store.records[index].payload.event.type = 'test.corrupted';
    assert.deepEqual(check(),{...observed.evidence,changed:1});
    store.records[index].payload.event.type = original;
    store.records.splice(index,1);
    assert.deepEqual(check(),{...observed.evidence,observed:events.length-1,missing:1});
  } finally {
    fs.rmSync(parent,{recursive:true,force:true});
  }
});
