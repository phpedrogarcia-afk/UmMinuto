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

test('dossier cites two distinct primary sources, both https', () => {
  const urls = dartDimorphosDossier.sources.map((s) => new URL(s.url).href);
  assert.equal(urls.length, 2);
  assert.equal(new Set(urls).size, 2);
  for (const { url, supports } of dartDimorphosDossier.sources) {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, 'https:');
    assert.equal(parsed.username, '');
    assert.equal(parsed.password, '');
    assert.ok(supports.trim().length > 0);
  }
  assert.ok(urls.some((u) => u.startsWith('https://science.nasa.gov/')));
  assert.ok(urls.some((u) => u.startsWith('https://www.esa.int/')));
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
