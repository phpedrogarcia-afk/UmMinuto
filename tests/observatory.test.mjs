import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { category, nature } from '../src/editorial/entry.ts';
import { editorialNatures, experiences, universes } from '../src/data/observatory.ts';

test('maps every editorial category to exactly one universe', () => {
  assert.deepEqual(
    universes.map(({ category: value }) => value).sort(),
    [...category.options].sort(),
  );
});

test('keeps universe codes and names unique', () => {
  assert.equal(new Set(universes.map(({ code }) => code)).size, universes.length);
  assert.equal(new Set(universes.map(({ name }) => name)).size, universes.length);
});

test('labels every editorial nature exactly once', () => {
  assert.deepEqual(
    editorialNatures.map(({ id }) => id).sort(),
    [...nature.options].sort(),
  );
});

test('marks planned experiences without presenting them as published', () => {
  assert.ok(experiences.length >= 6);
  assert.ok(experiences.every(({ status }) => status !== 'publicado'));
});

test('homepage keeps the symbolic clock non-predictive and motion-aware', async () => {
  const [page, clock, layout] = await Promise.all([
    readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/SymbolicClock.astro', import.meta.url), 'utf8'),
    readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8'),
  ]);
  assert.match(page, /Nenhuma notícia publicada ainda/);
  assert.match(clock, /não prevê catástrofes/);
  assert.match(clock, /prefers-reduced-motion: reduce/);
  assert.match(clock, /aria-pressed/);
  assert.match(layout, /noindex,nofollow/);
  assert.match(layout, /Pular para o conteúdo/);
});
