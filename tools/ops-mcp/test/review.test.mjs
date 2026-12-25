import test from 'node:test';
import assert from 'node:assert/strict';
import { argoReview, podOwner } from '../src/review.mjs';

test('review reports drift and unhealthy resources without raw data', () => {
  assert.deepEqual(argoReview({}), { available: false });
  const result = argoReview({ status: { resources: [
    { kind: 'Secret', name: 'hidden', status: 'OutOfSync', data: 'hidden' },
    { kind: 'Deployment', name: 'worker', health: { status: 'Progressing', message: 'hidden' } },
    { kind: 'Service', name: 'old', requiresPruning: true },
    { kind: 'Service', name: 'healthy', status: 'Synced', health: { status: 'Healthy' } },
  ] } });
  assert.deepEqual(result.resources.map(r => r.name), [null, 'worker', 'old']);
  assert.ok(!JSON.stringify(result).includes('hidden'));
  const many = argoReview({ status: { resources: Array(21).fill({ status: 'OutOfSync' }) } });
  assert.equal(many.count, 21);
  assert.equal(many.resources.length, 20);
  assert.equal(many.truncated, true);
});

test('only report explicit controlling owner', () => {
  assert.equal(podOwner({}), null);
  const ownerReferences = [{ name: 'other' }, { controller: true, kind: 'Job', name: 'job', uid: 'hidden' }];
  assert.deepEqual(podOwner({ metadata: { ownerReferences } }), { kind: 'Job', name: 'job' });
});
