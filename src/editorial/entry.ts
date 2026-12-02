import { z } from 'zod';

export const category = z.enum(['tecnologia','terra','geopolitica','desconhecido','arquivos','espaco','futuros']);
export const nature = z.enum(['fact','projection','hypothesis','unresolved','speculation','fiction']);
const source = z.object({ title: z.string().trim().min(1), url: z.url({ protocol: /^https?$/ }), accessedAt: z.iso.datetime() }).strict();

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
});
export type EditorialDraft = z.infer<typeof editorialDraft>;
