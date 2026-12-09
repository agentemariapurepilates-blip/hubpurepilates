// Resultado da mídia adicional separado pelo tipo de cada conjunto.
//
// Desde 09/12/2026 (pedido do Renan): conjunto de clique para o WhatsApp (CTWA)
// conta CONVERSAS INICIADAS; o resto conta o cadastro completo, que aparece como
// "Aulas experimentais". O tipo fica em dpp_ad_sets.tipo_resultado, preenchido
// pelo sync da Meta (supabase/functions/_shared/dpp-resultado.ts).
//
// Os dois nunca se somam: uma conversa não é uma aula agendada, e o custo de cada
// um só usa o gasto dos conjuntos daquele tipo.

export type TipoResultado = 'cadastro' | 'conversa';

export type MetricaDoConjunto = {
  ad_set_id: string;
  date: string;
  impressions: number | string;
  clicks: number | string;
  spend: number | string;
  results: number | string;
  reach: number | string;
  synced_at: string;
};

export type DiaDaUnidade = {
  date: string;
  impressions: number;
  clicks: number;
  spend: number;
  reach: number;
  synced_at: string;
  aulas: number;
  gastoAulas: number;
  conversas: number;
  gastoConversas: number;
};

export function tipoDoConjunto(tipos: Record<string, string | null | undefined>, adSetId: string): TipoResultado {
  return tipos[adSetId] === 'conversa' ? 'conversa' : 'cadastro';
}

// A unidade pode ter vários conjuntos (ex.: o pedido rodou num conjunto próprio e
// depois numa DCO, ou um de cadastro e outro de WhatsApp): junta tudo num dia só.
// O alcance do dia vira a soma dos conjuntos.
export function juntarPorDia(
  metricas: MetricaDoConjunto[],
  tipos: Record<string, string | null | undefined>,
): DiaDaUnidade[] {
  const dias: Record<string, DiaDaUnidade> = {};
  for (const m of metricas) {
    const d = dias[m.date] ?? (dias[m.date] = {
      date: m.date, impressions: 0, clicks: 0, spend: 0, reach: 0, synced_at: m.synced_at,
      aulas: 0, gastoAulas: 0, conversas: 0, gastoConversas: 0,
    });
    const gasto = Number(m.spend);
    const resultado = Number(m.results);
    d.impressions += Number(m.impressions);
    d.clicks += Number(m.clicks);
    d.spend += gasto;
    d.reach += Number(m.reach);
    if (tipoDoConjunto(tipos, m.ad_set_id) === 'conversa') {
      d.conversas += resultado;
      d.gastoConversas += gasto;
    } else {
      d.aulas += resultado;
      d.gastoAulas += gasto;
    }
    if (m.synced_at > d.synced_at) d.synced_at = m.synced_at;
  }
  return Object.values(dias).sort((a, b) => a.date.localeCompare(b.date));
}

export type TotaisPorTipo = {
  aulas: number;
  gastoAulas: number;
  custoPorAula: number | null;
  conversas: number;
  gastoConversas: number;
  custoPorConversa: number | null;
};

export function totaisPorTipo(dias: DiaDaUnidade[]): TotaisPorTipo {
  const t = dias.reduce(
    (a, d) => ({
      aulas: a.aulas + d.aulas,
      gastoAulas: a.gastoAulas + d.gastoAulas,
      conversas: a.conversas + d.conversas,
      gastoConversas: a.gastoConversas + d.gastoConversas,
    }),
    { aulas: 0, gastoAulas: 0, conversas: 0, gastoConversas: 0 },
  );
  return {
    ...t,
    custoPorAula: t.aulas > 0 ? t.gastoAulas / t.aulas : null,
    custoPorConversa: t.conversas > 0 ? t.gastoConversas / t.conversas : null,
  };
}

// Quais blocos de resultado aparecem: os tipos que rodaram no período (gasto ou
// resultado). Se nada rodou, os tipos dos conjuntos ligados à unidade. Sem nada,
// o de sempre (aulas).
export function tiposParaMostrar(dias: DiaDaUnidade[], tiposDosVinculos: TipoResultado[]): TipoResultado[] {
  const noPeriodo = new Set<TipoResultado>();
  for (const d of dias) {
    if (d.gastoAulas > 0 || d.aulas > 0) noPeriodo.add('cadastro');
    if (d.gastoConversas > 0 || d.conversas > 0) noPeriodo.add('conversa');
  }
  const base = noPeriodo.size > 0 ? noPeriodo : new Set(tiposDosVinculos);
  const ordem: TipoResultado[] = ['cadastro', 'conversa'];
  const tipos = ordem.filter((t) => base.has(t));
  return tipos.length > 0 ? tipos : ['cadastro'];
}
