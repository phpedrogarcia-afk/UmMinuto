# GENESIS-003 — Revisão arquitetural independente

Data: 2026-12-11

## Veredito

A fundação é proporcional ao estágio atual: Astro estático, TypeScript estrito,
Node 24, Zod para o contrato editorial e CI com permissões de leitura e Actions
fixadas por SHA. Não há motivo comprovado para adicionar framework de
aplicação, banco de dados, CMS ou dependência de interface neste ciclo.

## Achados e correções

1. **A página técnica concentrava estrutura e apresentação.** A homepage foi
   separada em layout base, componente do relógio e dados editoriais tipados.
   Isso permite evoluir conteúdo e experiência sem transformar `index.astro`
   em um arquivo monolítico.
2. **Categorias editoriais não tinham correspondência verificável com os
   universos.** Os sete universos agora mapeiam exatamente as categorias do
   contrato Zod, com teste de unicidade e cobertura.
3. **O contrato aceitava fontes duplicadas, credenciais embutidas em URLs e
   `updatedAt` anterior a `observedAt`.** Essas entradas agora são rejeitadas
   e cobertas por testes.
4. **Faltavam garantias básicas de acessibilidade e lançamento.** A página tem
   link de salto, foco visível, estrutura semântica, pausa do relógio, respeito
   a `prefers-reduced-motion` e permanece `noindex` enquanto não houver decisão
   de publicação/deploy.

## Riscos que continuam abertos

- Persistência, atualização sem rebuild e autoridade de publicação ainda não
  foram definidas. O contrato atual aceita somente rascunhos e não deve ser
  tratado como verificação factual.
- Não existe pipeline de fontes reais, revisão humana, correções ou retirada de
  conteúdo. Nenhuma notícia deve ser publicada antes dessas decisões.
- Domínio, hospedagem, cabeçalhos de segurança, analytics e monetização não
  foram escolhidos; portanto, não há deploy neste ciclo.
- O relógio usa o horário local do visitante apenas como metáfora visual. Ele
  não calcula risco, não agrega sinais e não faz previsões.

## Próxima decisão arquitetural

Definir o fluxo mínimo de conteúdo real: origem das fontes, armazenamento,
revisão, autoridade de publicação, correções e histórico. Só depois prototipar
o primeiro dossiê com fontes reais e avaliar uma prévia pública.
