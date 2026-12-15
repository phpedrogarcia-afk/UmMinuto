# CONTENT-002 — primeiro dossiê com fontes reais revisadas

Estado: protótipo em `src/data/dossiers/dart-dimorphos.ts`, como `draft`,
fora da homepage pública. Nenhum conteúdo factual foi publicado por esta
missão; publicação continua dependendo de decisão específica do Pedro.

## O dossiê

**DART: a primeira vez que a humanidade mudou a órbita de um corpo celeste**
(categoria `espaco`, natureza `fact`, status `draft`).

- Em 26 de setembro de 2022, a sonda DART da NASA atingiu de propósito o
  asteroide Dimorphos e encurtou sua órbita ao redor de Didymos de 11h55
  para 11h23 — 32 minutos anunciados em outubro de 2022 (± 2 min), valor
  refinado depois para cerca de 33 minutos.
- Foi a primeira vez que a humanidade mudou propositalmente o movimento de
  um objeto celeste.
- Em 25 de novembro de 2026, a missão Hera da ESA divulgou as primeiras
  imagens próximas do local: cratera do tamanho de um estádio na face
  atingida, Dimorphos girando de forma caótica e centenas de rochas
  orbitando o par.

## Fontes (conferidas diretamente em 2026-12-12 e 2026-12-13)

1. NASA, *Planetary Defense - DART* —
   `https://science.nasa.gov/planetary-defense-dart`
   Sustenta os números da órbita (11h55 → 11h23, 32 minutos), a
   primeira mudança proposital e o papel dos detritos ejetados.
2. ESA, *Hera reveals stadium-sized asteroid crater from spacecraft impact*
   (25 nov. 2026) —
   `https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-reveals-stadium-sized-asteroid-crater-left-after-spacecraft-impact`
   Sustenta a data do impacto (26 de setembro de 2022), o valor refinado
   de 33 minutos e os achados da Hera (cratera, giro caótico, rochas).
3. Thomas et al., *Orbital period change of Dimorphos due to the DART
   kinetic impact*, *Nature* 616, 448–451 (2023) —
   `https://www.nature.com/articles/s41586-023-05805-2`
   (DOI 10.1038/s41586-023-05805-2), conferido diretamente em
   2026-12-13. Artigo revisado por pares: sustenta que o impacto
   ocorreu em 26 de setembro de 2022 às 23:14 UTC e que a mudança no
   período orbital foi de −33,0 ± 1,0 minutos (3σ), com período
   pós-impacto de 11,372 ± 0,017 horas. Confirma o valor refinado de
   33 minutos sem depender só da menção da ESA.

Cada fonte traz o campo `supports`, dizendo o que ela de fato sustenta.

## Discrepância encontrada e tratada

A página da NASA traz "7:14 p.m. EDT on September 27, 2022" para o
impacto. Essa data conflita com o comunicado da própria NASA de 11 de
outubro de 2022 ("Sept. 26") e com a ESA (26 de setembro de 2022). O
dossiê usa 26 de setembro de 2022 (UTC) e **não** usa a página da NASA
para a data — o campo `supports` da fonte registra isso. Há um teste que
impede o erro de vazar para o resumo (`tests/dossier-dart.test.mjs`).

## Revisão registrada

Uma revisão com decisão `changes_requested` está registrada no dossiê.
Antes de ir para `in_review`, faltava:

- Confirmar o valor refinado de 33 minutos no artigo revisado por pares
  (Thomas et al., *Nature* 2023), em vez de depender só da menção da ESA.
- Não afirmar planos futuros da Hera (aproximação de dezembro de 2026,
  CubeSats de janeiro de 2027) como fato consumado.

## Resolução dos pontos da revisão (2026-12-13)

Os dois pontos foram resolvidos, sem mudar o status do dossiê
(continua `draft` fora da homepage):

- O valor de 33 minutos foi confirmado diretamente no artigo revisado
  por pares — Thomas et al., *Nature* 616, 448–451 (2023):
  −33,0 ± 1,0 minutos (3σ), período pós-impacto de 11,372 ± 0,017
  horas, impacto em 26 de setembro de 2022 às 23:14 UTC. O artigo foi
  adicionado como terceira fonte do dossiê, com campo `supports`.
- O resumo não afirma nenhum plano futuro da Hera: não menciona
  CubeSats, janeiro de 2027, dezembro de 2026 nem aproximação futura.
  Há teste que impede esse tipo de afirmação de entrar no resumo.

O registro original da revisão (`changes_requested`, 2026-12-12) foi
mantido intacto no dossiê como histórico; a aprovação para `in_review`
depende de um revisor humano diferente do autor, que ainda não ocorreu.

## O que o dossiê não faz

Não é publicado, não aparece na homepage e não tem aprovação humana.
Aprovação e publicação de conteúdo factual continuam dependendo de
decisão específica do Pedro (ver `docs/CONTENT-001-WORKFLOW.md`).

## Próximo passo

O dossiê aguarda um revisor humano diferente do autor (Pedro) para
movê-lo para `in_review` — ainda fora da homepage. Alternativa: prototipar
o segundo dossiê. Depois: decisão de domínio, hospedagem, critérios de
lançamento e autoridade de publicação.
