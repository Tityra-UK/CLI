import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateWrite } from '../dist/schema/writeSchema.js';

const key = '10000000-0000-4000-8000-000000000001';
const inDepth = {
  projectId: 'project-fixture',
  plan: 'automated',
  authorisation: true,
  auditScope: { mode: 'website' },
  maxPages: 100,
  maxCredits: 19,
  idempotencyKey: key,
};

test('In-Depth audit input with maxPages and maxCredits passes validation unchanged', () => {
  assert.equal(validateWrite('audit', inDepth), inDepth);
  const small = { ...inDepth, maxPages: 10 };
  assert.equal(validateWrite('audit', small), small);
});

test('In-Depth audit input without maxPages or maxCredits names what is needed', () => {
  for (const missing of ['maxPages', 'maxCredits']) {
    const body = { ...inDepth };
    delete body[missing];
    assert.throws(
      () => validateWrite('audit', body),
      (error) => {
        assert.match(error.message, /require maxPages .*10 to 100.* and maxCredits/);
        return true;
      },
      missing,
    );
  }
});

test('audit budget fields reject out-of-range, non-integer and mismatched values', () => {
  for (const change of [
    { maxPages: 9 },
    { maxPages: 101 },
    { maxPages: 50.5 },
    { maxPages: '100' },
    { maxCredits: 18 },
    { maxCredits: 20 },
    { maxCredits: '19' },
  ])
    assert.throws(() => validateWrite('audit', { ...inDepth, ...change }), JSON.stringify(change));
});

test('free audit input still works without budget fields and rejects them when present', () => {
  const free = {
    projectId: 'project-fixture',
    plan: 'free',
    authorisation: true,
    auditScope: { mode: 'website' },
    idempotencyKey: key,
  };
  assert.equal(validateWrite('audit', free), free);
  assert.throws(() => validateWrite('audit', { ...free, maxPages: 50 }));
  assert.throws(() => validateWrite('audit', { ...free, maxCredits: 19 }));
});
