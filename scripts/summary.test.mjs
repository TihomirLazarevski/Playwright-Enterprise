import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarize, markdown } from './summary.mjs';
const report = (stats) => ({ stats, suites: [] });
test('successful execution', () => assert.equal(summarize(report({ expected: 5 })).gate, 'PASS'));
for (const stats of [{ unexpected: 1 }, { flaky: 1 }, { skipped: 1 }, {}])
  test(`reject ${JSON.stringify(stats)}`, () =>
    assert.equal(summarize(report(stats)).gate, 'FAIL'));
test('reject invalid input', () => assert.throws(() => summarize({})));
test('nested failure evidence', () => {
  const s = summarize({
    stats: { unexpected: 1 },
    suites: [
      {
        suites: [
          { specs: [{ title: 'case', tests: [{ status: 'unexpected', projectName: 'api' }] }] },
        ],
      },
    ],
  });
  assert.equal(s.failures.length, 1);
  assert.match(markdown(s), /api: case/);
});
