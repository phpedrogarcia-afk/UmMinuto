# Bússola do UM MINUTO

## Produto e objetivo

O **UM MINUTO** é um observatório digital brasileiro do futuro da humanidade. A proposta é acompanhar acontecimentos que podem transformar a civilização e explorar suas possíveis consequências. A experiência será cinematográfica, tecnológica e apocalíptica, com preto e vermelho predominantes. O objetivo comercial é construir um ativo digital rentável, com audiência recorrente e menor dependência do tráfego do Google.

## Decisões vigentes

- **Experiência planejada.** Relógio simbólico de 60 segundos, Pulso Global, Radar Planetário, Efeito Dominó, Arquivo de Previsões e alertas personalizados. Universos editoriais: A Última Invenção, Terra Instável, O Tabuleiro, O Desconhecido, Arquivos Sombrios, Além da Terra e Depois do Fim. O relógio é uma metáfora, sem pretensão de prever uma catástrofe.
- **Editorial.** Distinguir fatos comprovados, projeções, hipóteses, mistérios inconclusivos e ficção especulativa. Registrar a origem das informações e nunca fabricar evidências.
- **Engenharia.** Vibe coding com ChatGPT, Codex, DeepSeek, Remote Desktop Commander e GitHub Actions. Astro estático + TypeScript, Node 24 e Zod; componentes interativos sob demanda. Agentes editoriais futuros atuarão sobre dados, não sobre código. Persistência, atualização do conteúdo sem rebuild e autoridade de publicação ainda precisam ser definidas.
- **Operação.** Bússola viva, contexto mínimo, reutilização antes de invenção, evidências verificáveis e validação proporcional ao risco. Usar ProjetoFio/FioBase sem duplicar infraestrutura.
- **Autorização vigente.** Em 2026-12-11, Pedro concedeu liberdade total para trabalhar continuamente no projeto, incluindo executar o código. Deploy, despesas e publicação de conteúdo factual continuam fora deste ciclo até decisão específica.

## Estado e evidência

- GENESIS-001-R1: ativação local do ProjetoFio recuperada e repetida com sucesso (exit 0); orientação FioBase instalada e conferida.
- GENESIS-002: scaffold Astro executável, página técnica noindex, contrato de rascunhos editoriais e lockfile.
- CI remoto comprovado: run #1, commit `6819452`, concluída com **Success em 26 segundos** em 2026-12-02.
- GENESIS-003: revisão arquitetural independente registrada em `docs/GENESIS-003-ARCHITECTURE-REVIEW.md`. A fundação estática foi mantida sem novas dependências; layout, dados editoriais e componente do relógio foram separados, e o contrato passou a rejeitar fontes duplicadas, credenciais em URLs de fontes e datas de atualização anteriores à observação.
- ART-001 + primeira experiência: homepage cinematográfica preto/vermelho, relógio simbólico acessível de 60 segundos com pausa e respeito a `prefers-reduced-motion`, sete universos, experiências planejadas e método editorial. A página declara que nenhuma notícia foi publicada e permanece `noindex`.
- CONTENT-001 (contrato): fluxo mínimo de conteúdo real implementado em `src/editorial/workflow.ts` e documentado em `docs/CONTENT-001-WORKFLOW.md` — persistência em arquivos versionados (histórico do Git como auditoria), fonte obrigatória com campo `supports`, revisão registrada, proibição de autoaprovação, correções públicas sem edição silenciosa. 27/27 testes e build aprovados em 2026-12-11.
- CONTENT-002 (primeiro dossiê): protótipo em `src/data/dossiers/dart-dimorphos.ts`, como `draft` fora da homepage — DART/Dimorphos com duas fontes primárias conferidas diretamente em 2026-12-12 (NASA e ESA), revisão registrada com `changes_requested`, e uma discrepância tratada: a página da NASA traz "27 de setembro de 2022" para o impacto; o dossiê usa 26 de setembro de 2022 (UTC), confirmado pela ESA e pelo comunicado da NASA de 11/10/2022. Documentado em `docs/CONTENT-002-DOSSIER-DART.md`. 32/32 testes e build aprovados em 2026-12-12.
- Ainda não há notícias reais publicadas, fontes automatizadas ou deploy; autoridade de publicação factual segue dependendo de decisão específica do Pedro.

## Mapa e próxima missão

| Arquivo | Responsabilidade |
| --- | --- |
| AGENTS.md | Entrada automática e regras de trabalho dos agentes. |
| docs/PROJECT-COMPASS.md | Estado, produto, decisões, limites e próxima missão. |
| docs/GENESIS-003-ARCHITECTURE-REVIEW.md | Revisão arquitetural, correções e riscos abertos. |
| src/layouts/BaseLayout.astro | Estrutura HTML, metadados, foco e movimento reduzido. |
| src/pages/index.astro | Homepage do observatório e estrutura editorial pública. |
| src/components/SymbolicClock.astro | Relógio simbólico acessível de 60 segundos. |
| src/data/observatory.ts | Universos, experiências e naturezas editoriais tipados. |
| src/editorial/entry.ts | Contrato de entrada de rascunhos; não é verificação factual nem autorização de publicação. |
| src/editorial/workflow.ts | CONTENT-001: ciclo de vida editorial, revisão, aprovação e correções. |
| docs/CONTENT-001-WORKFLOW.md | Decisões do fluxo mínimo de conteúdo real. |
| src/data/dossiers/dart-dimorphos.ts | CONTENT-002: primeiro dossiê (DART/Dimorphos), rascunho fora da homepage. |
| docs/CONTENT-002-DOSSIER-DART.md | Decisões, fontes e pendências do primeiro dossiê. |
| tests/dossier-dart.test.mjs | Garantias do dossiê: rascunho, fontes primárias, fora da homepage. |
| tests/ | Testes do contrato editorial, estrutura e garantias da homepage. |
| package.json / package-lock.json | Comandos e dependências reproduzíveis. |
| .github/workflows/ci.yml | Verificação automatizada; sem deploy. |

**Próxima missão — CONTENT-002 (continuação):** resolver os dois pontos da revisão registrada no dossiê DART (confirmar os 33 minutos no artigo revisado por pares, Thomas et al., *Nature* 2023; não afirmar planos futuros da Hera como fato) e, com aprovação de um revisor humano diferente do autor, mover o dossiê para `in_review` — ainda fora da homepage — ou prototipar o segundo dossiê. Antes disso, publicar a branch atual no GitHub assim que a permissão de escrita for liberada. Deploy somente após decisão de domínio/hospedagem e critérios de lançamento.

O repositório é público. Excluir credenciais, caminhos pessoais, documentação interna e evidências privadas dos commits.
