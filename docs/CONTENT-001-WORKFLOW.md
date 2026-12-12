# CONTENT-001 — fluxo mínimo de conteúdo real

Estado: contrato implementado e testado em `src/editorial/workflow.ts`.
Nenhum conteúdo factual foi publicado por esta missão; o primeiro dossiê
real continua pendente de fontes revisadas e decisão de lançamento.

## Decisões

- **Persistência:** arquivos versionados no repositório. O histórico do Git
  é a trilha de auditoria (quem mudou, quando, em qual commit/PR). Banco de
  dados só entra quando uma missão futura provar a necessidade — por exemplo,
  atualização sem rebuild ou volume que o repositório não sustente.
- **Origem das fontes:** toda entrada não-ficção exige ao menos uma fonte
  rastreável (título, URL http/https sem credenciais, data de acesso) e o
  campo `supports`, dizendo em palavras do revisor o que aquela fonte de
  fato sustenta. Lista de fontes decorativa não passa no contrato.
- **Revisão:** estados `draft → in_review → approved → published`, com
  `corrected` e `retracted` depois da publicação. Transições fora dessa
  ordem são rejeitadas por `canTransition`.
- **Autoridade de publicação:** nenhum schema publica. Entradas `approved`,
  `published` ou `corrected` exigem revisão registrada com decisão
  `approved`, e o autor não pode aprovar a própria entrada. Publicação de
  conteúdo factual continua dependendo de decisão específica do Pedro até
  ele definir outra autoridade.
- **Correções e histórico:** edição silenciosa de conteúdo publicado não é
  representável. Status `corrected` exige ao menos um registro público de
  correção (data, responsável e nota do que mudou e por quê), posterior à
  publicação. Retratação preserva o registro em vez de apagá-lo.

## O que o contrato não faz

Validação de forma e de ordem temporal não é verificação factual. O
contrato garante que fonte, revisão, aprovação e correção existam e estejam
na ordem certa; conferir se a fonte realmente sustenta a afirmação é o
trabalho humano registrado em `supports` e nas notas de revisão.

## Próximo passo

Prototipar o primeiro dossiê com fontes reais revisadas, ainda como
`draft`/`in_review` e fora da homepage pública, até Pedro decidir domínio,
hospedagem, critérios de lançamento e autoridade de publicação.
