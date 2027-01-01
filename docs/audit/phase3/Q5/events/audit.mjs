import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {FileJournal} from './skills/nova/core/state/journal.ts';
import {readPipelineAudit} from './skills/nova/core/telemetry/audit.ts';
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'q5-audit-'));
try {
const j=new FileJournal(path.join(tmp,'events.jsonl'));
for(const runId of ['A','B'])j.appendSequenced(sequence=>({schemaVersion:'lifecycle-event.v2',type:'run.started',identity:{runId},eventId:runId,sequence,occurredAt:'2026-01-01T00:00:00Z',causationId:null,payload:{password:'fixture'}}));
const a=readPipelineAudit(tmp,'A');
assert.deepEqual(a,readPipelineAudit(tmp,'A'));
assert.equal(a.events.length,1);assert.equal(a.events[0].eventId,'A');
assert.equal(a.events[0].payload.password,'[redacted]');
assert.equal(a.events[0].sourceRecordHash,j.records()[0].hash);
assert.equal(a.journalHead,j.records()[1].hash);
assert.throws(()=>readPipelineAudit(tmp,'C'),/AUDIT_RUN_MISSING/);
console.log('audit ok');
} finally {fs.rmSync(tmp,{force:true,recursive:true})}
