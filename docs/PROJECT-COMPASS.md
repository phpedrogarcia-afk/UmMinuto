# Bússola do UM MINUTO

## Produto e objetivo

O **UM MINUTO** é um observatório digital brasileiro do futuro da humanidade. A proposta é acompanhar acontecimentos que podem transformar a civilização e explorar suas possíveis consequências. A experiência será cinematográfica, tecnológica e apocalíptica, com preto e vermelho predominantes. O objetivo comercial é construir um ativo digital rentável, com audiência recorrente e menor dependência do tráfego do Google.

## Decisões vigentes

- **Experiência planejada.** Relógio simbólico de 60 segundos, Pulso Global, Radar Planetário, Efeito Dominó, Arquivo de Previsões e alertas personalizados. Universos editoriais: A Última Invenção, Terra Instável, O Tabuleiro, O Desconhecido, Arquivos Sombrios, Além da Terra e Depois do Fim. O relógio é uma metáfora, sem pretensão de prever uma catástrofe.
- **Editorial.** Distinguir fatos comprovados, projeções, hipóteses, mistérios inconclusivos e ficção especulativa. Registrar a origem das informações e nunca fabricar evidências.
- **Engenharia.** Vibe coding com ChatGPT, Codex, DeepSeek, Remote Desktop Commander e GitHub Actions. Astro estático + TypeScript, Node 24 e Zod; componentes interativos sob demanda. Agentes editoriais futuros atuarão sobre dados, não sobre código. Persistência, atualização do conteúdo sem rebuild e autoridade de publicação ainda precisam ser definidas.
- **Operação.** Bússola viva, contexto mínimo, reutilização antes de invenção, evidências verificáveis e validação proporcional ao risco. Usar ProjetoFio/FioBase sem duplicar infraestrutura.

## Estado e evidência — GENESIS-002, 2026-12-02

- GENESIS-001-R1: ativação local do ProjetoFio recuperada e repetida com sucesso (exit 0); orientação FioBase instalada e conferida.
- GENESIS-002: scaffold Astro executável, página técnica noindex, contrato de rascunhos editoriais e lockfile. Ainda não há notícias reais, interface cinematográfica, fontes automatizadas ou deploy.
- Validação local: npm ci, Astro check (0 erros/avisos), 8/8 testes e build PASS; auditoria npm reportou 0 vulnerabilidades nessa execução. Logs completos e backup da Bússola ficam em evidence/ local, ignorado pelo Git.
- CI: workflow com permissões de leitura, Actions fixadas por SHA e Node 24.20.0. Resultado no GitHub ainda não comprovado neste checkpoint.

## Mapa e próxima missão

| Arquivo | Responsabilidade |
| --- | --- |
| AGENTS.md | Entrada automática e regras de trabalho dos agentes. |
| docs/PROJECT-COMPASS.md | Estado, produto, decisões, limites e próxima missão. |
| src/pages/index.astro | Página técnica inicial; não é o design final. |
| src/editorial/entry.ts | Contrato de entrada de rascunhos; não é verificação factual nem autorização de publicação. |
| tests/editorial.test.mjs | Testes do contrato editorial. |
| package.json / package-lock.json | Comandos e dependências reproduzíveis. |
| .github/workflows/ci.yml | Verificação automatizada; sem deploy. |

**Próxima ação:** comprovar o primeiro CI remoto de GENESIS-002. Depois, GENESIS-003 (revisão arquitetural independente), seguida de ART-001 (DNA visual), conforme autorização. A referência artística está preservada localmente.

O repositório é público. Excluir credenciais, caminhos pessoais, documentação interna e evidências privadas dos commits. O primeiro envio da fundação foi autorizado; novos merges, pushes, deploys, despesas e despacho de agentes exigem autorização conforme o escopo.
