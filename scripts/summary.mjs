import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
export function summarize(report) {
  if (!report.stats || !Array.isArray(report.suites))
    throw new Error('Invalid Playwright JSON report');
  const { expected = 0, unexpected = 0, flaky = 0, skipped = 0, duration = 0 } = report.stats;
  const failures = [];
  function walk(suite) {
    for (const spec of suite.specs ?? [])
      for (const test of spec.tests ?? []) {
        if (test.status === 'unexpected')
          failures.push({
            title: spec.title,
            project: test.projectName ?? '',
            file: spec.file ?? '',
          });
      }
    for (const child of suite.suites ?? []) walk(child);
  }
  report.suites.forEach(walk);
  return {
    expected,
    unexpected,
    flaky,
    skipped,
    duration,
    failures,
    gate: unexpected === 0 && flaky === 0 && skipped === 0 && expected > 0 ? 'PASS' : 'FAIL',
  };
}
export function markdown(s) {
  const clean = (v) => String(v).replace(/[\r\n|<>]/g, ' ');
  return [
    '# QA execution summary',
    '',
    `Quality gate: **${s.gate}**`,
    '',
    '| Expected | Unexpected | Flaky | Skipped | Duration (ms) |',
    '|---:|---:|---:|---:|---:|',
    `| ${s.expected} | ${s.unexpected} | ${s.flaky} | ${s.skipped} | ${Math.round(s.duration)} |`,
    '',
    '## Unexpected outcomes',
    ...s.failures.map((f) => `- ${clean(f.project)}: ${clean(f.title)} (${clean(f.file)})`),
    '',
    'Source: latest Playwright JSON report; expected outcomes are not necessarily passing assertions.',
  ].join('\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const s = summarize(JSON.parse(readFileSync(process.argv[2] ?? 'reports/results.json', 'utf8')));
  mkdirSync('reports', { recursive: true });
  writeFileSync('reports/summary.md', markdown(s));
  console.log(markdown(s));
  if (s.gate === 'FAIL') process.exitCode = 1;
}
