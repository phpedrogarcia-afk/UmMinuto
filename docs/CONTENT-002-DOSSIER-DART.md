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

## Fontes (conferidas diretamente em 2026-12-12)

1. NASA, *Planetary Defense - DART* —
   `https://science.nasa.gov/planetary-defense-dart`
   Sustenta os números da órbita (11h55 → 11h23, 32 minutos), a
   primeira mudança proposital e o papel dos detritos ejetados.
2. ESA, *Hera reveals stadium-sized asteroid crater from spacecraft impact*
   (25 nov. 2026) —
   `https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-reveals-stadium-sized-asteroid-crater-left-after-spacecraft-impact`
   Sustenta a data do impacto (26 de setembro de 2022), o valor refinado
   de 33 minutos e os achados da Hera (cratera, giro caótico, rochas).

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
Antes de ir para `in_review`, falta:

- Confirmar o valor refinado de 33 minutos no artigo revisado por pares
  (Thomas et al., *Nature* 2023), em vez de depender só da menção da ESA.
- Não afirmar planos futuros da Hera (aproximação de dezembro de 2026,
  CubeSats de janeiro de 2027) como fato consumado.

## O que o dossiê não faz

Não é publicado, não aparece na homepage e não tem aprovação humana.
Aprovação e publicação de conteúdo factual continuam dependendo de
decisão específica do Pedro (ver `docs/CONTENT-001-WORKFLOW.md`).

## Próximo passo

Resolver os dois pontos da revisão acima e, com aprovação de um revisor
humano diferente do autor, mover o dossiê para `in_review` — ainda fora
da homepage — ou prototipar o segundo dossiê. Depois: decisão de domínio,
hospedagem, critérios de lançamento e autoridade de publicação.
