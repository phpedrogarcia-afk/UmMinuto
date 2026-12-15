import type { z } from 'zod';
import type { category, nature } from '../editorial/entry';

export type EditorialCategory = z.infer<typeof category>;
export type EditorialNature = z.infer<typeof nature>;

export interface Universe {
  category: EditorialCategory;
  code: string;
  name: string;
  question: string;
  scope: string;
}

/** Editorial structure only: these entries are not news or factual claims. */
export const universes: readonly Universe[] = [
  {
    category: 'tecnologia',
    code: '01',
    name: 'A Última Invenção',
    question: 'O que acontece quando criamos algo que já não conseguimos controlar?',
    scope: 'Inteligência artificial, automação e tecnologias capazes de reorganizar a sociedade.',
  },
  {
    category: 'terra',
    code: '02',
    name: 'Terra Instável',
    question: 'Quais limites do planeta estamos testando ao mesmo tempo?',
    scope: 'Clima, energia, alimentos, água e os sistemas que sustentam a vida.',
  },
  {
    category: 'geopolitica',
    code: '03',
    name: 'O Tabuleiro',
    question: 'Quem ganha poder quando o mundo muda de eixo?',
    scope: 'Estados, empresas, recursos estratégicos e disputas pelo futuro.',
  },
  {
    category: 'desconhecido',
    code: '04',
    name: 'O Desconhecido',
    question: 'O que ainda não sabemos — e como separar mistério de evidência?',
    scope: 'Fenômenos inconclusivos tratados com método, contexto e incerteza explícita.',
  },
  {
    category: 'arquivos',
    code: '05',
    name: 'Arquivos Sombrios',
    question: 'Quais decisões do passado continuam produzindo consequências?',
    scope: 'Documentos, crises e escolhas históricas relidas à luz do presente.',
  },
  {
    category: 'espaco',
    code: '06',
    name: 'Além da Terra',
    question: 'Até onde a humanidade consegue levar a própria história?',
    scope: 'Exploração espacial, riscos cósmicos e a expansão da presença humana.',
  },
  {
    category: 'futuros',
    code: '07',
    name: 'Depois do Fim',
    question: 'Se o mundo conhecido acabar, o que pode nascer no lugar?',
    scope: 'Cenários, adaptações e futuros possíveis — sempre identificados como projeção ou especulação.',
  },
] as const;

export interface Experience {
  name: string;
  status: 'primeira versão' | 'estrutura editorial' | 'planejado';
  description: string;
}

export const experiences: readonly Experience[] = [
  {
    name: 'Relógio de Um Minuto',
    status: 'primeira versão',
    description: 'Uma metáfora visual para lembrar que decisões humanas acontecem em tempo real. Não é uma previsão.',
  },
  {
    name: 'Pulso Global',
    status: 'planejado',
    description: 'Sinais relevantes reunidos com fonte, data e grau de certeza — sem transformar ruído em alarme.',
  },
  {
    name: 'Radar Planetário',
    status: 'planejado',
    description: 'Um mapa de pressões e mudanças que merecem acompanhamento contínuo.',
  },
  {
    name: 'Efeito Dominó',
    status: 'estrutura editorial',
    description: 'Cadeias de consequência explicadas passo a passo, separando evidência de hipótese.',
  },
  {
    name: 'Arquivo de Previsões',
    status: 'estrutura editorial',
    description: 'Previsões registradas com data e autoria para serem conferidas depois, sem reescrever o passado.',
  },
  {
    name: 'Alertas personalizados',
    status: 'planejado',
    description: 'Acompanhamento por universo e tema, somente depois de existir uma base editorial confiável.',
  },
] as const;

export const editorialNatures: readonly { id: EditorialNature; label: string; meaning: string }[] = [
  { id: 'fact', label: 'Fato comprovado', meaning: 'Afirmação sustentada por fontes rastreáveis.' },
  { id: 'projection', label: 'Projeção', meaning: 'Cenário derivado de premissas declaradas.' },
  { id: 'hypothesis', label: 'Hipótese', meaning: 'Explicação possível que ainda precisa de prova.' },
  { id: 'unresolved', label: 'Mistério inconclusivo', meaning: 'Evidência insuficiente para uma conclusão.' },
  { id: 'speculation', label: 'Especulação', meaning: 'Exploração assumida de possibilidades.' },
  { id: 'fiction', label: 'Ficção', meaning: 'Narrativa inventada, identificada como tal.' },
] as const;
