// CONTENT-002: guards for the first real-source dossier.
// The dossier is a draft outside the public homepage: it must stay
// unpublished, keep its sources traceable, and never leak the date
// error found on the NASA DART page ("September 27, 2022") into the copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { editorialEntry } from '../src/editorial/workflow.ts';
import { dartDimorphosDossier } from '../src/data/dossiers/dart-dimorphos.ts';

test('dossier is a valid draft with no publication date', () => {
  assert.equal(editorialEntry.safeParse(dartDimorphosDossier).success, true);
  assert.equal(dartDimorphosDossier.status, 'draft');
  assert.equal(dartDimorphosDossier.publishedAt, undefined);
  assert.equal(dartDimorphosDossier.nature, 'fact');
  assert.equal(dartDimorphosDossier.category, 'espaco');
});

test('dossier cites three distinct primary sources, all https', () => {
  const urls = dartDimorphosDossier.sources.map((s) => new URL(s.url).href);
  assert.equal(urls.length, 3);
  assert.equal(new Set(urls).size, 3);
  for (const { url, supports } of dartDimorphosDossier.sources) {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, 'https:');
    assert.equal(parsed.username, '');
    assert.equal(parsed.password, '');
    assert.ok(supports.trim().length > 0);
  }
  assert.ok(urls.some((u) => u.startsWith('https://science.nasa.gov/')));
  assert.ok(urls.some((u) => u.startsWith('https://www.esa.int/')));
  assert.ok(urls.some((u) => u.startsWith('https://www.nature.com/articles/s41586-023-05805-2')));
});

test('dossier records a review asking for changes, not an approval', () => {
  assert.equal(dartDimorphosDossier.reviews.length, 1);
  assert.equal(dartDimorphosDossier.reviews[0].decision, 'changes_requested');
  // A draft with only a changes_requested review cannot be published.
  assert.equal(
    editorialEntry.safeParse({ ...dartDimorphosDossier, status: 'published' }).success,
    false,
  );
});

test('the refined 33 minutes are backed by the peer-reviewed paper', () => {
  const nature = dartDimorphosDossier.sources.find((s) =>
    s.url.startsWith('https://www.nature.com/articles/s41586-023-05805-2'),
  );
  assert.ok(nature, 'Nature source must be present');
  assert.ok(nature.supports.includes('−33,0 ± 1,0 minutos'));
  assert.ok(nature.supports.includes('Thomas et al.'));
  assert.ok(nature.supports.includes('10.1038/s41586-023-05805-2'));
});

test('summary asserts no Hera future plans as fact', () => {
  const { summary } = dartDimorphosDossier;
  for (const forbidden of ['CubeSat', 'janeiro de 2027', 'dezembro de 2026', 'aproximação']) {
    assert.equal(summary.includes(forbidden), false, `summary must not mention ${forbidden}`);
  }
});

test('summary does not repeat the NASA page date error', () => {
  assert.equal(dartDimorphosDossier.summary.includes('27 de setembro'), false);
  assert.ok(dartDimorphosDossier.summary.includes('26 de setembro de 2022'));
  assert.ok(dartDimorphosDossier.summary.includes('32 minutos'));
  assert.ok(dartDimorphosDossier.summary.includes('33 minutos'));
});

test('dossier is not referenced by the public homepage', () => {
  const homepage = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert.equal(homepage.includes('dossier'), false);
  assert.equal(homepage.includes('dart-dimorphos'), false);
  assert.equal(homepage.includes('dossiers/'), false);
});
