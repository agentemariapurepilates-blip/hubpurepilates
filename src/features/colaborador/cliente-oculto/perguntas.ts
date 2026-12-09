// Formulário de cliente oculto — cópia fiel do Google Forms "Jornada de Novembro
// | Visita de cliente oculto" (09/12/2026). Os textos das perguntas são os de lá.
//
// Para uma jornada nova: troque JORNADA (e o texto de abertura, se mudar). As
// visitas antigas continuam com a jornada delas. Os `id` são as chaves gravadas
// em `respostas`: não renomeie um id já usado, ou as visitas antigas perdem a
// resposta daquela pergunta.

export const JORNADA = {
  nome: 'Jornada de Novembro',
  titulo: 'Visita de cliente oculto',
  abertura:
    'Faça a visita como cliente oculto, sem avisar a unidade. Envie uma resposta por visita até 21/01/2027. Registre o que observou e sinalize quando um item não se aplicar ou não puder ser observado. Os resultados serão discutidos em 28/01/2027.',
};

export const OPCOES_GRADE = [
  { id: 'sim', nome: 'Sim' },
  { id: 'nao', nome: 'Não' },
  { id: 'na', nome: 'Não se aplica / não observei' },
] as const;

export type RespostaGrade = (typeof OPCOES_GRADE)[number]['id'];

export type Pergunta =
  | { id: string; tipo: 'paragrafo' | 'numero'; titulo: string; obrigatoria?: boolean }
  | { id: string; tipo: 'grade'; titulo: string; obrigatoria?: boolean; linhas: { id: string; texto: string }[] };

export interface Secao {
  titulo: string;
  descricao?: string;
  perguntas: Pergunta[];
}

/** Nome, unidade e datas ficam em colunas próprias; o resto, aqui. */
export const SECOES: Secao[] = [
  {
    titulo: 'Agendamento e pré-visita',
    descricao: 'Faça a tentativa de agendamento pelo site da Pure Pilates.',
    perguntas: [
      {
        id: 'agendamento',
        tipo: 'grade',
        titulo: 'O que aconteceu no agendamento?',
        obrigatoria: true,
        linhas: [
          { id: 'site_concluido', texto: 'O agendamento pelo site foi concluído.' },
          { id: 'ficha_email', texto: 'Recebi a ficha de avaliação por e-mail.' },
        ],
      },
      {
        id: 'agendamento_relato',
        tipo: 'paragrafo',
        titulo: 'Conte como foi o agendamento. Houve dificuldade, atraso na confirmação ou contato da unidade antes da aula?',
      },
    ],
  },
  {
    titulo: 'Atendimento e recepção',
    perguntas: [
      {
        id: 'chegada',
        tipo: 'grade',
        titulo: 'O que você observou na chegada?',
        obrigatoria: true,
        linhas: [
          { id: 'acolheu', texto: 'O professor recebeu e acolheu você na chegada.' },
          { id: 'consultou_ficha', texto: 'O professor consultou ou confirmou as informações da ficha de avaliação antes da aula.' },
        ],
      },
      {
        id: 'recepcao_relato',
        tipo: 'paragrafo',
        obrigatoria: true,
        titulo:
          'Como foi a recepção? Se você conseguiu comparar uma aula experimental direta com uma experiência via Wellhub, que diferenças de atendimento observou?',
      },
    ],
  },
  {
    titulo: 'Professor e condução da aula',
    perguntas: [
      {
        id: 'aula',
        tipo: 'grade',
        titulo: 'Quais práticas você observou durante a aula?',
        linhas: [
          { id: 'uniforme', texto: 'O professor usou o uniforme da Pure Pilates.' },
          { id: 'principios', texto: 'O professor explicou ou aplicou os princípios do Pilates.' },
          { id: 'demonstrou', texto: 'O professor demonstrou os exercícios.' },
          { id: 'comandos', texto: 'O professor deu comandos verbais claros.' },
          { id: 'volume_voz', texto: 'O volume da voz permitiu ouvir as instruções.' },
          { id: 'correcoes', texto: 'O professor acompanhou a execução e fez correções quando necessário.' },
          { id: 'atencao', texto: 'O professor manteve a atenção nos alunos durante a aula.' },
        ],
      },
      { id: 'duracao_min', tipo: 'numero', titulo: 'Qual foi a duração da aula, em minutos?' },
      { id: 'qtd_alunos', tipo: 'numero', titulo: 'Quantos alunos participaram da aula, contando você?' },
      { id: 'qtd_aparelhos', tipo: 'numero', titulo: 'Quantos aparelhos diferentes foram utilizados na aula?' },
      {
        id: 'aula_detalhes',
        tipo: 'paragrafo',
        titulo:
          'O professor estava descalço, de meia ou usava outro calçado? Houve alongamento no solo ou no aparelho? Quais acessórios foram usados? Se observou uso do celular, em que situação?',
      },
    ],
  },
  {
    titulo: 'Vendas e pós-aula',
    descricao:
      'Registre o que foi dito espontaneamente e o que foi respondido após sua pergunta. Responda aos cenários combinados apenas se você recebeu essa atribuição.',
    perguntas: [
      {
        id: 'conversa_comercial',
        tipo: 'paragrafo',
        titulo:
          'Como o professor ou a equipe apresentou a Pure Pilates e conduziu a conversa comercial? Quais planos, valores e diferenciais foram explicados? Inclua o aplicativo e as regras de faltas, se mencionados.',
      },
      {
        id: 'contato_pos_aula',
        tipo: 'paragrafo',
        titulo:
          'Depois da aula, alguém da unidade ou o franqueado entrou em contato para explicar os planos? Informe quem fez o contato, por qual canal e quanto tempo depois.',
      },
      {
        id: 'mensagem_semana',
        tipo: 'paragrafo',
        titulo:
          'Você recebeu outra mensagem uma semana ou mais após a aula? Informe a data, o canal e o motivo. Se ainda não passou uma semana, registre isso.',
      },
      {
        id: 'cenario_plano',
        tipo: 'paragrafo',
        titulo:
          'Se você recebeu este cenário, o plano oferecido foi compatível com as necessidades que você apresentou? Qual plano foi oferecido e por quê?',
      },
      {
        id: 'cenario_sozinho',
        tipo: 'paragrafo',
        titulo: 'Se você recebeu este cenário, pergunte se é possível fazer a aula sozinho(a) no horário. Qual foi a resposta?',
      },
      {
        id: 'cenario_remarcar',
        tipo: 'paragrafo',
        titulo:
          'Se você recebeu este cenário, pergunte se, ao perder uma aula, você pode remarcar para outro horário. Qual foi a resposta?',
      },
    ],
  },
  {
    titulo: 'Loja, comunicação e identidade visual',
    perguntas: [
      {
        id: 'loja',
        tipo: 'grade',
        titulo: 'Quais itens estavam presentes ou em uso na unidade?',
        linhas: [
          { id: 'arara', texto: 'A arara de vendas tinha produtos expostos.' },
          { id: 'tv_eletromidia', texto: 'A TV da Eletromidia estava ligada, exibindo conteúdo.' },
          { id: 'radio_pure', texto: 'A Rádio Pure estava tocando.' },
          { id: 'xuxinhas', texto: 'Havia xuxinhas ou elásticos de cabelo disponíveis.' },
          { id: 'baleiro', texto: 'Havia baleiro com balas.' },
        ],
      },
      {
        id: 'fachada',
        tipo: 'paragrafo',
        titulo: 'Como estava a fachada da unidade? Você identificou algum item fora do layout previsto? Descreva o que observou.',
      },
    ],
  },
  {
    titulo: 'Manutenção, limpeza e estrutura',
    perguntas: [
      {
        id: 'manutencao',
        tipo: 'grade',
        titulo: 'Como estavam os itens de manutenção e limpeza?',
        linhas: [
          { id: 'ar', texto: 'O ar-condicionado estava funcionando.' },
          { id: 'tv', texto: 'A TV estava funcionando.' },
          { id: 'aparelhos', texto: 'Os aparelhos estavam organizados e em ordem.' },
          { id: 'bebedouro', texto: 'O bebedouro estava limpo e funcionando.' },
          { id: 'copos', texto: 'Havia copos disponíveis para água.' },
          { id: 'estudio_limpo', texto: 'O estúdio estava limpo.' },
          { id: 'banheiro_limpo', texto: 'O banheiro estava limpo.' },
          { id: 'sabonete', texto: 'Havia sabonete e demais itens básicos no banheiro.' },
          { id: 'pintura', texto: 'A pintura estava bem conservada.' },
          { id: 'iluminacao', texto: 'A iluminação estava funcionando, sem lâmpadas queimadas.' },
        ],
      },
      {
        id: 'problemas_estrutura',
        tipo: 'paragrafo',
        titulo: 'Se identificou problemas de estrutura, manutenção ou limpeza, descreva o item e onde ocorreu.',
      },
    ],
  },
  {
    titulo: 'Boas práticas e oportunidades de melhoria',
    perguntas: [
      {
        id: 'boa_pratica',
        tipo: 'paragrafo',
        titulo: 'O que funcionou bem e poderia ser divulgado como boa prática para outras unidades? Dê um exemplo concreto.',
      },
      {
        id: 'melhoria',
        tipo: 'paragrafo',
        titulo:
          'Qual melhoria você priorizaria a partir do que observou? Descreva o fato e, se tiver uma sugestão, indique o que poderia ser feito.',
      },
    ],
  },
];

export type Respostas = Record<string, string | Record<string, RespostaGrade>>;

/** O que falta preencher nas perguntas obrigatórias (vazio = pode enviar). */
export function pendencias(respostas: Respostas): string[] {
  const faltam: string[] = [];
  for (const s of SECOES) {
    for (const p of s.perguntas) {
      if (!p.obrigatoria) continue;
      const r = respostas[p.id];
      if (p.tipo === 'grade') {
        const g = (r ?? {}) as Record<string, RespostaGrade>;
        if (p.linhas.some((l) => !g[l.id])) faltam.push(p.titulo);
      } else if (typeof r !== 'string' || !r.trim()) {
        faltam.push(p.titulo);
      }
    }
  }
  return faltam;
}
