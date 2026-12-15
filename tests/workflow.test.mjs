import test from 'node:test';
import assert from 'node:assert/strict';
import { canTransition, editorialEntry } from '../src/editorial/workflow.ts';

const t = (day) => `2026-12-${day}T12:00:00Z`;
const base = {
  id: 'fixture-entry-1',
  title: 'Synthetic fixture',
  summary: 'Not a real news item.',
  category: 'tecnologia',
  nature: 'fact',
  status: 'draft',
  author: 'agent-fixture',
  sources: [
    {
      title: 'Example fixture',
      url: 'https://example.com/source',
      accessedAt: t('02'),
      supports: 'Supports only the synthetic fixture claim.',
    },
  ],
  reviews: [],
  corrections: [],
  createdAt: t('02'),
  updatedAt: t('02'),
};
const approval = {
  reviewer: 'human-reviewer',
  reviewedAt: t('03'),
  decision: 'approved',
  notes: 'Sources checked against the summary.',
};
const published = {
  ...base,
  status: 'published',
  reviews: [approval],
  updatedAt: t('04'),
  publishedAt: t('04'),
};

test('accepts a sourced draft without review', () =>
  assert.equal(editorialEntry.safeParse(base).success, true));
test('rejects approval without a recorded approved review', () =>
  assert.equal(editorialEntry.safeParse({ ...base, status: 'approved' }).success, false));
test('rejects self-approval by the author', () =>
  assert.equal(
    editorialEntry.safeParse({
      ...base,
      status: 'approved',
      reviews: [{ ...approval, reviewer: base.author }],
    }).success,
    false,
  ));
test('accepts a published entry approved by another reviewer', () =>
  assert.equal(editorialEntry.safeParse(published).success, true));
test('rejects publication before the approval review', () =>
  assert.equal(
    editorialEntry.safeParse({ ...published, publishedAt: t('02') }).success,
    false,
  ));
test('rejects a corrected entry with no correction record', () =>
  assert.equal(
    editorialEntry.safeParse({ ...published, status: 'corrected' }).success,
    false,
  ));
test('accepts a corrected entry with a public correction note', () =>
  assert.equal(
    editorialEntry.safeParse({
      ...published,
      status: 'corrected',
      corrections: [
        { correctedAt: t('05'), correctedBy: 'human-reviewer', note: 'Fixed the date.' },
      ],
      updatedAt: t('05'),
    }).success,
    true,
  ));
test('rejects corrections dated before publication', () =>
  assert.equal(
    editorialEntry.safeParse({
      ...published,
      status: 'corrected',
      corrections: [
        { correctedAt: t('03'), correctedBy: 'human-reviewer', note: 'Too early.' },
      ],
    }).success,
    false,
  ));
test('rejects sources that do not say what they support', () =>
  assert.equal(
    editorialEntry.safeParse({
      ...base,
      sources: [{ title: 'X', url: 'https://example.com/x', accessedAt: t('02') }],
    }).success,
    false,
  ));
test('rejects drafts carrying a publication date', () =>
  assert.equal(editorialEntry.safeParse({ ...base, publishedAt: t('04') }).success, false));
test('allows only forward editorial transitions', () => {
  assert.equal(canTransition('draft', 'in_review'), true);
  assert.equal(canTransition('draft', 'published'), false);
  assert.equal(canTransition('in_review', 'approved'), true);
  assert.equal(canTransition('published', 'draft'), false);
  assert.equal(canTransition('retracted', 'draft'), false);
});
