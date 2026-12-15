import test from 'node:test';
import assert from 'node:assert/strict';
import { editorialDraft } from '../src/editorial/entry.ts';

const timestamp = '2026-12-02T12:00:00Z';
const sample = { id:'fixture-1', title:'Synthetic fixture', summary:'Not a real news item.', category:'tecnologia', nature:'fact', status:'draft', sources:[{title:'Example fixture',url:'https://example.com/source',accessedAt:timestamp}], updatedAt:timestamp };
test('accepts a sourced draft', () => assert.equal(editorialDraft.safeParse(sample).success,true));
test('rejects unsourced factual content', () => assert.equal(editorialDraft.safeParse({...sample,sources:[]}).success,false));
test('permits explicitly fictional drafts', () => assert.equal(editorialDraft.safeParse({...sample,nature:'fiction',sources:[]}).success,true));
test('rejects unrecognized editorial nature', () => assert.equal(editorialDraft.safeParse({...sample,nature:'certain'}).success,false));
test('rejects unsafe source protocols', () => assert.equal(editorialDraft.safeParse({...sample,sources:[{...sample.sources[0],url:'javascript:alert(1)'}]}).success,false));
test('rejects invalid timestamps', () => assert.equal(editorialDraft.safeParse({...sample,updatedAt:'yesterday'}).success,false));
test('does not accept publication authority', () => assert.equal(editorialDraft.safeParse({...sample,status:'published'}).success,false));
test('rejects unknown fields', () => assert.equal(editorialDraft.safeParse({...sample,admin:true}).success,false));
test('rejects source URLs containing credentials', () => assert.equal(editorialDraft.safeParse({...sample,sources:[{...sample.sources[0],url:'https://user:secret@example.com/source'}]}).success,false));
test('rejects duplicated source URLs', () => assert.equal(editorialDraft.safeParse({...sample,sources:[sample.sources[0],sample.sources[0]]}).success,false));
test('rejects updates earlier than the observation', () => assert.equal(editorialDraft.safeParse({...sample,observedAt:'2026-12-03T12:00:00Z'}).success,false));
