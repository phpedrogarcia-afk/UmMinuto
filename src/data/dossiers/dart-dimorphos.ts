// CONTENT-002: primeiro dossiê com fontes reais revisadas.
// Rascunho fora da homepage pública: nada aqui é publicado nem exibido
// em src/pages/index.astro. Cada afirmação do resumo é sustentada por
// uma fonte primária (NASA, ESA ou o artigo revisado por pares da Nature)
// no campo `supports` da fonte.
// Atenção: a página da NASA traz "27 de setembro de 2022" para o impacto;
// a data usada aqui é 26 de setembro de 2022 (UTC), confirmada pelo
// comunicado da NASA de 11 de outubro de 2022, pela ESA e pelo artigo
// da Nature (Thomas et al., 2023).
// Revisão de 2026-12-12 resolvida em 2026-12-13: os 33 minutos foram
// confirmados no artigo revisado por pares e o resumo não afirma planos
// futuros da Hera como fato. Falta apenas a aprovação de um revisor
// humano diferente do autor para mover o dossiê para `in_review`.
import { editorialEntry } from '../../editorial/workflow.ts';

export const dartDimorphosDossier = editorialEntry.parse({
  id: 'dossier-dart-dimorphos',
  title: 'DART: a primeira vez que a humanidade mudou a órbita de um corpo celeste',
  summary:
    'Em 26 de setembro de 2022, a sonda DART da NASA atingiu de propósito o asteroide Dimorphos e encurtou sua órbita ao redor de Didymos de 11 horas e 55 minutos para 11 horas e 23 minutos — 32 minutos anunciados em outubro de 2022, com incerteza de cerca de 2 minutos, e valor refinado depois para cerca de 33 minutos. Foi a primeira vez que a humanidade mudou propositalmente o movimento de um objeto celeste. Em 25 de novembro de 2026, a missão Hera da ESA divulgou as primeiras imagens próximas do local: a face atingida foi achatada em uma cratera do tamanho de um estádio, Dimorphos gira agora de forma caótica e centenas de rochas orbitam o par de asteroides.',
  category: 'espaco',
  nature: 'fact',
  status: 'draft',
  author: 'Oliveira (Muse)',
  observedAt: '2022-09-26T23:14:00Z',
  sources: [
    {
      title: 'Planetary Defense - DART - NASA Science',
      url: 'https://science.nasa.gov/planetary-defense-dart',
      accessedAt: '2026-12-12T12:52:00Z',
      supports:
        'Sustenta que o impacto alterou a órbita de Dimorphos de 11h55 para 11h23 (32 minutos anunciados em outubro de 2022), que foi a primeira mudança proposital no movimento de um objeto celeste e que os detritos ejetados ampliaram o empuxo. Não é usada para a data do impacto: a página traz "27 de setembro de 2022", em conflito com o comunicado da NASA de 11 de outubro de 2022 e com a ESA.',
    },
    {
      title: 'Hera reveals stadium-sized asteroid crater from spacecraft impact - ESA',
      url: 'https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-reveals-stadium-sized-asteroid-crater-left-after-spacecraft-impact',
      accessedAt: '2026-12-12T12:52:00Z',
      supports:
        'Sustenta que o impacto ocorreu em 26 de setembro de 2022, que a órbita foi encurtada em 33 minutos (valor refinado), e que as primeiras imagens da Hera, divulgadas em 25 de novembro de 2026, mostram uma cratera do tamanho de um estádio na face atingida, Dimorphos girando de forma caótica e centenas de rochas orbitando o par.',
    },
    {
      title: 'Orbital period change of Dimorphos due to the DART kinetic impact - Nature',
      url: 'https://www.nature.com/articles/s41586-023-05805-2',
      accessedAt: '2026-12-13T12:35:00Z',
      supports:
        'Sustenta, como artigo revisado por pares (Thomas et al., Nature 616, 448–451, 2023; DOI 10.1038/s41586-023-05805-2), que o impacto ocorreu em 26 de setembro de 2022 às 23:14 UTC e que a mudança no período orbital foi de −33,0 ± 1,0 minutos (3σ), com período pós-impacto de 11,372 ± 0,017 horas. Confirma o valor refinado de 33 minutos sem depender só da menção da ESA.',
    },
  ],
  reviews: [
    {
      reviewer: 'Oliveira (Muse)',
      reviewedAt: '2026-12-12T13:00:00Z',
      decision: 'changes_requested',
      notes:
        'Fontes primárias conferidas diretamente em 2026-12-12. Antes de ir para in_review: confirmar o valor refinado de 33 minutos no artigo revisado por pares (Thomas et al., Nature 2023) em vez de depender só da menção da ESA; não afirmar planos futuros da Hera (aproximação de dezembro de 2026, CubeSats de janeiro de 2027) como fato consumado.',
    },
  ],
  corrections: [],
  createdAt: '2026-12-12T13:00:00Z',
  updatedAt: '2026-12-13T12:35:00Z',
});
