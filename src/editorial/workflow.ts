import { z } from 'zod';
import { category, nature } from './entry.ts';

// CONTENT-001: minimum real-content workflow.
// Persistence is versioned files in the repository (git history is the audit
// trail) until a later mission proves a database is needed. Validation here
// enforces shape and ordering only; it is not fact-checking, and no schema
// grants publication authority — a named human reviewer does.

export const editorialStatus = z.enum([
  'draft',
  'in_review',
  'approved',
  'published',
  'corrected',
  'retracted',
]);

const transitions: Record<z.infer<typeof editorialStatus>, z.infer<typeof editorialStatus>[]> = {
  draft: ['in_review', 'retracted'],
  in_review: ['draft', 'approved', 'retracted'],
  approved: ['in_review', 'published', 'retracted'],
  published: ['corrected', 'retracted'],
  corrected: ['corrected', 'retracted'],
  retracted: [],
};

export function canTransition(
  from: z.infer<typeof editorialStatus>,
  to: z.infer<typeof editorialStatus>,
): boolean {
  return transitions[from].includes(to);
}

const sourceUrl = z.url({ protocol: /^https?$/ }).refine((value) => {
  const url = new URL(value);
  return url.username === '' && url.password === '';
}, 'Source URLs must not contain credentials.');

const source = z
  .object({
    title: z.string().trim().min(1),
    url: sourceUrl,
    accessedAt: z.iso.datetime(),
    // What this source actually supports, in the reviewer's words. Prevents
    // a source list that decorates claims it never checked.
    supports: z.string().trim().min(1),
  })
  .strict();

const review = z
  .object({
    reviewer: z.string().trim().min(1),
    reviewedAt: z.iso.datetime(),
    decision: z.enum(['approved', 'changes_requested', 'rejected']),
    notes: z.string().trim().min(1),
  })
  .strict();

const correction = z
  .object({
    correctedAt: z.iso.datetime(),
    correctedBy: z.string().trim().min(1),
    // Public-facing explanation of what changed and why. Silent edits to
    // published content are not representable in this schema.
    note: z.string().trim().min(1),
  })
  .strict();

export const editorialEntry = z
  .object({
    id: z.string().trim().min(1),
    title: z.string().trim().min(1),
    summary: z.string().trim().min(1),
    category,
    nature,
    status: editorialStatus,
    author: z.string().trim().min(1),
    observedAt: z.iso.datetime().optional(),
    sources: z.array(source),
    reviews: z.array(review),
    corrections: z.array(correction),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
    publishedAt: z.iso.datetime().optional(),
  })
  .strict()
  .superRefine((entry, ctx) => {
    const issue = (path: string, message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message });

    if (entry.nature !== 'fiction' && entry.sources.length === 0) {
      issue('sources', 'Non-fiction requires a traceable source.');
    }
    const urls = entry.sources.map(({ url }) => new URL(url).href);
    if (new Set(urls).size !== urls.length) {
      issue('sources', 'Source URLs must not be duplicated.');
    }
    if (Date.parse(entry.updatedAt) < Date.parse(entry.createdAt)) {
      issue('updatedAt', 'updatedAt must not precede createdAt.');
    }
    if (entry.observedAt && Date.parse(entry.updatedAt) < Date.parse(entry.observedAt)) {
      issue('updatedAt', 'updatedAt must not precede observedAt.');
    }

    const publicStatuses = ['approved', 'published', 'corrected'];
    if (publicStatuses.includes(entry.status)) {
      const approval = entry.reviews.find((r) => r.decision === 'approved');
      if (!approval) {
        issue('reviews', 'Approval requires a recorded approved review.');
      } else if (approval.reviewer === entry.author) {
        issue('reviews', 'The author cannot approve their own entry.');
      }
    }

    if (entry.status === 'published' || entry.status === 'corrected') {
      if (!entry.publishedAt) {
        issue('publishedAt', 'Published entries must record publishedAt.');
      } else {
        const approval = entry.reviews.find((r) => r.decision === 'approved');
        if (approval && Date.parse(entry.publishedAt) < Date.parse(approval.reviewedAt)) {
          issue('publishedAt', 'publishedAt must not precede the approval review.');
        }
        for (const c of entry.corrections) {
          if (Date.parse(c.correctedAt) < Date.parse(entry.publishedAt)) {
            issue('corrections', 'Corrections must not precede publication.');
            break;
          }
        }
      }
    }

    if (entry.status === 'corrected' && entry.corrections.length === 0) {
      issue('corrections', 'Corrected entries must record at least one correction.');
    }
    if (entry.status === 'draft' && entry.publishedAt) {
      issue('publishedAt', 'Drafts must not carry a publication date.');
    }
  });

export type EditorialEntry = z.infer<typeof editorialEntry>;
export type EditorialStatus = z.infer<typeof editorialStatus>;
