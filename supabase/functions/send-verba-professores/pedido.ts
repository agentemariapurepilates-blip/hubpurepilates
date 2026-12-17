// Pedido de verba para campanha de recrutamento de novos professores.
//
// Funções puras, sem API do Deno: a Edge Function usa para validar e montar o
// que vai para o n8n, e a tela do Hub importa as mesmas regras para o
// formulário nunca aceitar algo que o servidor recusaria. Testado pelo vitest
// do projeto em src/features/geral/verba-professores/.
//
// O FLUXO É O DA MÍDIA ADICIONAL, DO PEDIDO À APROVAÇÃO (pedido do usuário em
// 16/09/2026): mesmos campos, mesmo e-mail pelo n8n, mesma aprovação. A única
// diferença é que os planos A/B/C viram VERBA LIVRE.
//
// A quantidade de professores existiu na primeira versão e saiu a pedido do
// usuário (16/09/2026). Se ainda chegar (site antigo em cache), é ignorada.

/** Verba em reais inteiros. Centavos não fazem sentido numa verba de mídia. */
export const VALOR_MINIMO = 1;
export const VALOR_MAXIMO = 1_000_000;

const TAMANHO_MAXIMO_TEXTO = 200;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface PedidoDeVerba {
  nome_franqueado: string;
  nome_unidade: string;
  data_inauguracao: string;
  /** Quando a campanha deve começar ('AAAA-MM-DD', hoje ou futuro). */
  data_inicio: string;
  valor_verba: number;
  email_unidade: string;
  email_franqueado: string | null;
}

export type ResultadoDaValidacao =
  | { ok: true; pedido: PedidoDeVerba; erro?: undefined }
  | { ok: false; erro: string; pedido?: undefined };

function texto(v: unknown): string {
  return typeof v === 'string' ? v.trim() : '';
}

/** 'AAAA-MM-DD' que existe no calendário (recusa 2026-02-30). */
function dataValida(v: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const [ano, mes, dia] = v.split('-').map(Number);
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  return d.getUTCFullYear() === ano && d.getUTCMonth() === mes - 1 && d.getUTCDate() === dia;
}

/** Hoje em Brasília ('AAAA-MM-DD'), que é o relógio de quem pede. Brasília é UTC-3 o ano todo. */
export function hojeEmBrasilia(agora: Date = new Date()): string {
  return new Date(agora.getTime() - 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** Antecedência mínima entre o pedido e o início da campanha, em dias corridos (regra do marketing, 17/12/2026). */
export const DIAS_MINIMOS_ATE_O_INICIO = 7;

/** Primeiro dia em que a campanha pode começar: hoje em Brasília + 7 dias ('AAAA-MM-DD'). */
export function inicioMinimoDaCampanha(agora: Date = new Date()): string {
  const d = new Date(hojeEmBrasilia(agora) + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + DIAS_MINIMOS_ATE_O_INICIO);
  return d.toISOString().slice(0, 10);
}

/** Valida o corpo recebido. Mensagens em português, prontas para a tela. */
export function validarPedido(corpo: unknown): ResultadoDaValidacao {
  const c = (corpo ?? {}) as Record<string, unknown>;

  const nome_franqueado = texto(c.nome_franqueado);
  const nome_unidade = texto(c.nome_unidade);
  const data_inauguracao = texto(c.data_inauguracao);
  const data_inicio = texto(c.data_inicio);
  const email_unidade = texto(c.email_unidade);
  const email_franqueado = texto(c.email_franqueado) || null;

  if (!nome_franqueado) return { ok: false, erro: 'Informe o nome do franqueado.' };
  if (!nome_unidade) return { ok: false, erro: 'Informe o nome da unidade.' };
  if (nome_franqueado.length > TAMANHO_MAXIMO_TEXTO || nome_unidade.length > TAMANHO_MAXIMO_TEXTO) {
    return { ok: false, erro: 'Nome muito longo.' };
  }
  if (!dataValida(data_inauguracao)) return { ok: false, erro: 'Informe a data de inauguração.' };
  if (!dataValida(data_inicio)) return { ok: false, erro: 'Informe a data de início da campanha.' };
  const inicioMinimo = inicioMinimoDaCampanha();
  if (data_inicio < inicioMinimo) {
    return {
      ok: false,
      erro: `A campanha só pode começar a partir de ${formatarData(inicioMinimo)}, ${DIAS_MINIMOS_ATE_O_INICIO} dias depois de hoje.`,
    };
  }

  const valor_verba = c.valor_verba;
  if (typeof valor_verba !== 'number' || !Number.isInteger(valor_verba)
      || valor_verba < VALOR_MINIMO || valor_verba > VALOR_MAXIMO) {
    return { ok: false, erro: `A verba precisa ser um valor inteiro em reais, de R$ ${VALOR_MINIMO} a ${formatarReais(VALOR_MAXIMO)}.` };
  }


  if (!EMAIL.test(email_unidade)) return { ok: false, erro: 'E-mail da unidade inválido.' };
  if (email_franqueado && !EMAIL.test(email_franqueado)) {
    return { ok: false, erro: 'E-mail do franqueado inválido.' };
  }

  return {
    ok: true,
    pedido: { nome_franqueado, nome_unidade, data_inauguracao, data_inicio, valor_verba, email_unidade, email_franqueado },
  };
}

/** 3500 → "R$ 3.500,00". Sem Intl: o ICU do Deno e o do navegador divergem em espaço. */
export function formatarReais(valor: number): string {
  const inteiro = Math.trunc(valor).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `R$ ${inteiro},00`;
}

/**
 * O que a pessoa digitou no campo de valor → reais inteiros (ou null se vazio).
 *
 * Só a parte ANTES da vírgula conta. A versão anterior removia todo caractere
 * que não fosse dígito, então "9.000,00" virava 900000 e "15.000,00" passava do
 * teto — e o botão de envio ficava desabilitado sem dizer por quê.
 */
export function lerReais(digitado: string): number | null {
  const digitos = digitado.split(',')[0].replace(/\D/g, '');
  return digitos ? Number(digitos) : null;
}

/** '2026-10-05' → '05/10/2026', sem depender de fuso nem de ICU. */
export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split('-');
  return `${dia}/${mes}/${ano}`;
}

/**
 * E-mails da lista de destinatários prontos para o campo "Para" do Gmail:
 * só os válidos, sem repetição (ignorando maiúsculas) e sem espaços.
 * A tabela já tem UNIQUE, mas "Rh@x.com" e "rh@x.com" passariam nele.
 */
export function destinatariosDoEmail(linhas: Array<{ email: string | null }>): string[] {
  const vistos = new Set<string>();
  const saida: string[] = [];
  for (const { email } of linhas) {
    const limpo = (email ?? '').trim();
    if (!EMAIL.test(limpo) || vistos.has(limpo.toLowerCase())) continue;
    vistos.add(limpo.toLowerCase());
    saida.push(limpo);
  }
  return saida;
}

/**
 * Corpo enviado ao webhook do n8n. Mesmos campos que a send-midia-adicional
 * manda, para o workflow ser uma CÓPIA do da Mídia Adicional: `plano` e
 * `plano_label` continuam existindo, com o texto da verba. Os campos próprios
 * (valor_verba, valor_verba_fmt) vão junto para quem quiser usar.
 *
 * Diferença: `destinatarios`. Na Mídia Adicional quem recebe é fixo no n8n;
 * aqui é a lista que os admins cadastram no Hub, e o Gmail usa no "Para".
 */
export function corpoDoWebhook(
  id: string,
  pedido: PedidoDeVerba,
  enviadoPor: string | null,
  destinatarios: string[],
) {
  const planoLabel =
    `${formatarReais(pedido.valor_verba)} — campanha de recrutamento de novos professores`;

  return {
    id,
    tipo: 'verba_professores',
    nome_franqueado: pedido.nome_franqueado,
    nome_unidade: pedido.nome_unidade,
    data_inauguracao: pedido.data_inauguracao,
    data_inauguracao_fmt: formatarData(pedido.data_inauguracao),
    data_inicio: pedido.data_inicio,
    data_inicio_fmt: formatarData(pedido.data_inicio),
    plano: 'verba_professores',
    plano_label: planoLabel,
    valor_verba: pedido.valor_verba,
    valor_verba_fmt: formatarReais(pedido.valor_verba),
    email_unidade: pedido.email_unidade,
    email_franqueado: pedido.email_franqueado,
    submitted_by: enviadoPor,
    // Lista cadastrada pelos admins no Hub; o nó Gmail do n8n usa no "Para".
    destinatarios,
  };
}
