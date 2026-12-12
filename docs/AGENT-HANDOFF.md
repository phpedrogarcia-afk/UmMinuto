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
- `main` remota conhecida em 2026-12-11: `6819452` (`chore: establish UmMinuto engineering foundation`)
- Branch de trabalho: `genesis-003-art-001-homepage`
- Commits locais: `e725fe6` (homepage), `bc23f50` (handoff), `9f46c87` (CONTENT-001) e o commit do CONTENT-002 registrado na entrada abaixo (ver `git log` na branch para o hash atual)
- Publicação remota da branch: bloqueada em 2026-12-11 e novamente em 2026-12-12 por permissão da integração do GitHub (`403 Resource not accessible by integration` ao criar branch). Portanto, outra IA que olhar só a `main` remota ainda não verá esse incremento até a branch ser publicada ou uma issue registrar o handoff.

## Entradas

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
  2026-12-12: `403 Resource not accessible by integration`. Push, PR e
  issue dependem de Pedro liberar a permissão de escrita da integração
  para o repositório `UmMinuto`.

Próxima missão:

- Resolver os pontos da revisão do dossiê DART e, com aprovação humana,
  movê-lo para `in_review` (ainda fora da homepage) ou prototipar o
  segundo dossiê.
- Publicar a branch `genesis-003-art-001-homepage` assim que a permissão
  for liberada, abrir PR, aguardar CI remoto e só então considerar merge.
