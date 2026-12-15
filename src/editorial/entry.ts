import { z } from 'zod';

export const category = z.enum(['tecnologia','terra','geopolitica','desconhecido','arquivos','espaco','futuros']);
export const nature = z.enum(['fact','projection','hypothesis','unresolved','speculation','fiction']);
const sourceUrl = z.url({ protocol: /^https?$/ }).refine((value) => {
  const url = new URL(value);
  return url.username === '' && url.password === '';
}, 'Source URLs must not contain credentials.');
const source = z.object({ title: z.string().trim().min(1), url: sourceUrl, accessedAt: z.iso.datetime() }).strict();

// Draft intake only: validation is not fact-checking or publication authority.
export const editorialDraft = z.object({
  id: z.string().trim().min(1),
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1),
  category,
  nature,
  status: z.literal('draft'),
  observedAt: z.iso.datetime().optional(),
  sources: z.array(source),
  updatedAt: z.iso.datetime(),
}).strict().superRefine((entry, ctx) => {
  if (entry.nature !== 'fiction' && entry.sources.length === 0) {
    ctx.addIssue({ code: 'custom', path: ['sources'], message: 'Non-fiction requires a traceable source.' });
  }

  const sourceUrls = entry.sources.map(({ url }) => new URL(url).href);
  if (new Set(sourceUrls).size !== sourceUrls.length) {
    ctx.addIssue({ code: 'custom', path: ['sources'], message: 'Source URLs must not be duplicated.' });
  }

  if (entry.observedAt && Date.parse(entry.updatedAt) < Date.parse(entry.observedAt)) {
    ctx.addIssue({ code: 'custom', path: ['updatedAt'], message: 'updatedAt must not precede observedAt.' });
  }
});
export type EditorialDraft = z.infer<typeof editorialDraft>;
