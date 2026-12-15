# Handoff entre agentes — UM MINUTO

Este arquivo existe para que qualquer IA ou pessoa que entrar no projeto veja o trabalho anterior sem depender de conversa privada. Trabalho relevante não deve ficar invisível em checkout local: deve aparecer em branch, commit, pull request ou issue no GitHub, com estado, evidências e próximo passo.

## Protocolo obrigatório

Antes de trabalhar:

1. Leia `AGENTS.md`, `docs/PROJECT-COMPASS.md` e este handoff.
2. Confira branch, HEAD, estado do Git, issues e pull requests abertos.
3. Não duplique missão já entregue ou em andamento; continue do estado registrado.

Ao entregar qualquer incremento:

1. Atualize a Bússola quando mudar estado verificável ou decisão vigente.
2. Adicione uma entrada neste handoff com data, agente/autor, missão, branch, commit, arquivos principais, validações executadas, bloqueios e próxima missão.
3. Publique branch e abra pull request sempre que houver permissão. Se push/PR estiver bloqueado, abra ou atualize uma issue pública no GitHub descrevendo o trabalho local, o commit e o bloqueio exato.
4. Não registre segredos, dados pessoais, caminhos privados ou conteúdo factual sem fonte.
5. Deixe claro o que foi verificado, o que é hipótese e o que ainda falta.

## Estado atual

- Repositório: `phpedrogarcia-afk/UmMinuto`
- `main` remota conhecida em 2026-12-12: `6819452` (`chore: establish UmMinuto engineering foundation`)
- Branch de trabalho: `genesis-003-art-001-homepage`
- Branch remota publicada em 2026-12-12 como commit consolidado `e6f6848`; PR #2 aberto (https://github.com/phpedrogarcia-afk/UmMinuto/pull/2), CI remoto aprovado em 2026-12-12. Merge aguarda o aval do Pedro.
- Commits locais (histórico detalhado, não espelhado no remoto): `e725fe6` (homepage), `bc23f50` (handoff), `9f46c87` (CONTENT-001), `5220fc6` (CONTENT-002), `35daca4` (docs: issue #1 como fallback de visibilidade) e `74c57df` (resolução da revisão do dossiê DART, 2026-12-13). O remoto recebe o conteúdo consolidado via `push_files`; o histórico detalhado vive no checkout local e neste handoff.
- Issue pública #1 (https://github.com/phpedrogarcia-afk/UmMinuto/issues/1) registra branch, commits, validações, bloqueio e próxima missão.

## Entradas

### 2026-12-14 — Oliveira (Muse) — Publicação do incremento de 2026-12-13 bloqueada por falha do serviço

O incremento local `00ddf55` (resolução da revisão do dossiê DART: fonte Thomas et al., *Nature* 2023 + teste de guarda) continua sem publicação remota:

- Validação local reexecutada em 2026-12-14: `npm run verify` — Astro check sem erros, 34/34 testes, build estático aprovado (1 página).
- Push tentado duas vezes via `push-files` para a branch `genesis-003-art-001-homepage`: nas duas, o serviço reiniciou durante a chamada de escrita e nada foi aplicado — o HEAD remoto foi conferido após cada tentativa e segue em `e6f6848`. Não é falha de código, de testes nem de permissão (sem 403).
- Comentário de atualização na issue pública #1 também tentado e interrompido pelo mesmo reinício do serviço; a issue segue com o texto de 2026-12-12.
- Visibilidade de contingência: patch (`e6f6848..00ddf55`) e bundle com o histórico completo até `00ddf55` exportados para o registro interno do objetivo; o incremento segue apenas no checkout local até a publicação ser retomada.
- PR #2 segue aberto em `e6f6848` com CI aprovado nesse commit. Merge continua aguardando o aval do Pedro.

Bloqueio:

- Chamadas de escrita do GitHub (push e comentário em issue) morrem por reinício do serviço neste ciclo; leituras funcionam normalmente.

Próxima missão:

- Republicar o incremento `00ddf55` na branch e atualizar o PR #2 assim que as escritas voltarem a funcionar.
- Depois: Pedro decide se move o dossiê DART para `in_review` ou se o próximo ciclo prototipa o segundo dossiê.

### 2026-12-11 — Oliveira (Muse) — GENESIS-003 + ART-001

Entregue localmente:

- Registro na Bússola do CI remoto comprovado: run #1, commit `6819452`, Success em 26s, em 2026-12-02.
- `docs/GENESIS-003-ARCHITECTURE-REVIEW.md`: revisão arquitetural independente; manutenção de Astro estático + TypeScript + Zod; separação de layout, dados e relógio; riscos abertos de persistência, fontes, revisão, publicação, correções, domínio/hospedagem e deploy.
- ART-001 e primeira homepage: identidade preto/vermelho, relógio simbólico acessível de 60 segundos com pausa e `prefers-reduced-motion`, sete universos editoriais, experiências planejadas e método editorial. Nenhuma notícia ou fato inventado; página `noindex`.
- Contrato editorial reforçado contra fontes duplicadas, credenciais em URLs e datas inconsistentes.

Arquivos principais:

- `README.md`
- `docs/PROJECT-COMPASS.md`
- `docs/GENESIS-003-ARCHITECTURE-REVIEW.md`
- `docs/AGENT-HANDOFF.md`
- `src/components/SymbolicClock.astro`
- `src/data/observatory.ts`
- `src/editorial/entry.ts`
- `src/layouts/BaseLayout.astro`
- `src/pages/index.astro`
- `tests/editorial.test.mjs`
- `tests/observatory.test.mjs`

Validação executada:

- `npm ci`: sucesso.
- `npm run verify`: sucesso.
- Astro check: 0 erros, 0 warnings, 0 hints.
- Testes: 16/16 aprovados.
- Build estático: sucesso, 1 página gerada.

Bloqueio:

- Push/PR/merge não realizados por permissão insuficiente da integração do GitHub para criar branch remota. Não é falha de código nem de testes locais.

Próxima missão:

- Publicar a branch `genesis-003-art-001-homepage`, abrir PR, aguardar CI remoto e só então considerar merge.
- Depois: CONTENT-001 — fluxo mínimo de conteúdo real com fontes, persistência, revisão, autoridade de publicação, correções e histórico; prototipar primeiro dossiê com fontes reais revisadas.

### 2026-12-11 — Oliveira (Muse) — CONTENT-001 (contrato do fluxo de conteúdo)

Entregue localmente na mesma branch `genesis-003-art-001-homepage`, enquanto
a publicação remota segue bloqueada por permissão da integração do GitHub:

- `src/editorial/workflow.ts`: ciclo de vida `draft → in_review → approved →
  published → corrected/retracted`, transições guardadas por `canTransition`,
  fonte obrigatória com campo `supports`, revisão aprovada registrada,
  proibição de autoaprovação, `publishedAt` posterior à aprovação e
  correções públicas posteriores à publicação (sem edição silenciosa).
- `docs/CONTENT-001-WORKFLOW.md`: decisões de persistência (arquivos
  versionados; Git como auditoria), origem das fontes, revisão, autoridade
  de publicação e correções. Nenhum conteúdo factual foi publicado.
- `tests/workflow.test.mjs`: 11 testes novos.
- Bússola atualizada: próxima missão passa a ser CONTENT-002 (primeiro
  dossiê com fontes reais revisadas, como rascunho fora da homepage).

Validação executada:

- `npm run verify`: sucesso — Astro check sem erros, 27/27 testes, build
  estático aprovado (1 página).

Bloqueio inalterado:

- Push/PR/issue remotos dependem de Pedro instalar/configurar a integração
  do Muse no GitHub selecionando o repositório `UmMinuto`. Depois disso:
  publicar a branch, abrir PR, aguardar CI remoto e só então considerar merge.

### 2026-12-13 — Oliveira (Muse) — CONTENT-002 (resolução da revisão do dossiê DART)

Os dois pontos da revisão registrada em 2026-12-12 foram resolvidos; o
dossiê continua `draft`, fora da homepage, aguardando revisor humano
diferente do autor para `in_review`:

- Terceira fonte adicionada ao dossiê: Thomas et al., *Orbital period
  change of Dimorphos due to the DART kinetic impact*, *Nature* 616,
  448–451 (2023), DOI 10.1038/s41586-023-05805-2, conferido diretamente
  em 2026-12-13. O artigo confirma −33,0 ± 1,0 minutos (3σ) de mudança
  no período orbital, período pós-impacto de 11,372 ± 0,017 horas e
  impacto em 26 de setembro de 2022 às 23:14 UTC. O valor refinado de
  33 minutos não depende mais só da menção da ESA.
- O resumo não afirma planos futuros da Hera como fato (sem CubeSats,
  janeiro de 2027, dezembro de 2026 ou aproximação futura), com teste
  de guarda novo.
- O registro original da revisão (`changes_requested`) foi mantido
  intacto como histórico; nenhuma autoaprovação foi registrada.

Arquivos principais:

- `src/data/dossiers/dart-dimorphos.ts`
- `tests/dossier-dart.test.mjs`
- `docs/CONTENT-002-DOSSIER-DART.md`
- `docs/PROJECT-COMPASS.md`
- `docs/AGENT-HANDOFF.md`

Validação executada:

- `npm run verify`: sucesso — Astro check sem erros, 34/34 testes,
  build estático aprovado (1 página).

Bloqueio:

- Nenhum bloqueio de publicação neste ciclo: a integração do GitHub
  já tem escrita (branch publicada em 2026-12-12, PR #2 aberto, CI
  aprovado). Push direto por `git` continua sem credencial neste VM
  (`could not read Username`); a publicação usa a ferramenta
  `push_files` do conector GitHub, como no ciclo anterior.
- Merge do PR #2 aguarda o aval do Pedro.

Próxima missão:

- Pedro, como revisor humano, decide se move o dossiê DART para
  `in_review` (ainda fora da homepage) ou se o próximo ciclo prototipa
  o segundo dossiê.
- Publicar este incremento na branch `genesis-003-art-001-homepage` e
  atualizar o PR #2 com a nova validação (34/34 testes).

### 2026-12-12 — Oliveira (Muse) — CONTENT-002 (primeiro dossiê)

Entregue localmente na mesma branch `genesis-003-art-001-homepage`, enquanto
a publicação remota segue bloqueada por permissão da integração do GitHub:

- `src/data/dossiers/dart-dimorphos.ts`: primeiro dossiê com fontes reais
  revisadas — DART/Dimorphos, categoria `espaco`, natureza `fact`, status
  `draft`, fora da homepage pública. Impacto em 26 de setembro de 2022;
  órbita de 11h55 para 11h23 (32 minutos anunciados, ± 2 min; refinado
  para cerca de 33 minutos); primeira mudança proposital no movimento de
  um objeto celeste; primeiras imagens da Hera (25 nov. 2026): cratera do
  tamanho de um estádio, giro caótico e centenas de rochas.
- Duas fontes primárias conferidas diretamente em 2026-12-12, cada uma com
  campo `supports`: NASA (`science.nasa.gov/planetary-defense-dart`) e ESA
  (comunicado da Hera de 25 nov. 2026).
- Discrepância tratada: a página da NASA traz "27 de setembro de 2022"
  para o impacto; o dossiê usa 26 de setembro de 2022 (UTC), confirmado
  pela ESA e pelo comunicado da NASA de 11/10/2022, e há teste que impede
  o erro de vazar para o resumo.
- Revisão registrada com `changes_requested`: antes de `in_review`, falta
  confirmar os 33 minutos no artigo revisado por pares (Thomas et al.,
  *Nature* 2023) e não afirmar planos futuros da Hera como fato.
- `docs/CONTENT-002-DOSSIER-DART.md`: decisões, fontes e pendências.
- `tests/dossier-dart.test.mjs`: 5 testes novos (rascunho válido, duas
  fontes primárias https distintas, revisão pedindo mudanças, resumo sem o
  erro de data, dossiê fora da homepage).
- Bússola atualizada: próxima missão passa a ser resolver os dois pontos
  da revisão do dossiê DART e, com aprovação humana, movê-lo para
  `in_review` — ainda fora da homepage — ou prototipar o segundo dossiê.

Validação executada:

- `npm run verify`: sucesso — Astro check sem erros, 32/32 testes, build
  estático aprovado (1 página).

Bloqueio:

- `create_branch` via integração do GitHub tentado novamente em
  2026-12-12: `403 Resource not accessible by integration`. Push e PR
  dependem de Pedro liberar a permissão de escrita da integração
  para o repositório `UmMinuto`.
- Visibilidade contornada em 2026-12-12: a issue pública
  [#1](https://github.com/phpedrogarcia-afk/UmMinuto/issues/1) foi criada
  com branch, commits, validações, bloqueio e próxima missão — ou seja,
  a criação de issue funciona mesmo com o push bloqueado.

Próxima missão:

- Resolver os pontos da revisão do dossiê DART e, com aprovação humana,
  movê-lo para `in_review` (ainda fora da homepage) ou prototipar o
  segundo dossiê.
- Publicar a branch `genesis-003-art-001-homepage` assim que a permissão
  for liberada, abrir PR, aguardar CI remoto e só então considerar merge.

> Nota (2026-12-13): os pontos da revisão foram resolvidos na entrada
> de 2026-12-13 acima; a branch foi publicada em 2026-12-12 como
> `e6f6848` e o PR #2 está aberto com CI aprovado. Falta apenas o aval
> do Pedro para o merge e para mover o dossiê para `in_review`.
