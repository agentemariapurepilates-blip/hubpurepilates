import { describe, it, expect } from 'vitest';
import { juntarPorDia, tiposParaMostrar, totaisPorTipo, type MetricaDoConjunto } from './resultados';

const linha = (ad_set_id: string, date: string, spend: number | string, results: number, extra: Partial<MetricaDoConjunto> = {}): MetricaDoConjunto => ({
  ad_set_id, date, spend, results, impressions: 100, clicks: 10, reach: 50, synced_at: '2026-12-09T06:00:00Z', ...extra,
});

// Unidade como a Estação Grajaú 2: um conjunto de formulário e um de WhatsApp.
const tipos = { form: 'cadastro', zap: 'conversa' };

describe('juntarPorDia', () => {
  it('separa aulas e conversas no mesmo dia, sem somar uma na outra', () => {
    const dias = juntarPorDia([linha('form', '2026-12-01', '20.00', 2), linha('zap', '2026-12-01', '18.50', 6)], tipos);
    expect(dias).toHaveLength(1);
    expect(dias[0]).toMatchObject({ aulas: 2, gastoAulas: 20, conversas: 6, gastoConversas: 18.5, spend: 38.5, impressions: 200, clicks: 20, reach: 100 });
  });

  it('conjunto sem tipo conhecido conta como aula (o de sempre)', () => {
    const dias = juntarPorDia([linha('outro', '2026-12-01', 10, 1)], tipos);
    expect(dias[0]).toMatchObject({ aulas: 1, conversas: 0 });
  });

  it('ordena por data e guarda a sincronização mais nova do dia', () => {
    const dias = juntarPorDia([
      linha('zap', '2026-12-02', 5, 1),
      linha('form', '2026-12-01', 5, 1),
      linha('zap', '2026-12-01', 5, 1, { synced_at: '2026-12-09T07:00:00Z' }),
    ], tipos);
    expect(dias.map((d) => d.date)).toEqual(['2026-12-01', '2026-12-02']);
    expect(dias[0].synced_at).toBe('2026-12-09T07:00:00Z');
  });
});

describe('totaisPorTipo', () => {
  it('custo de cada tipo usa só o gasto daquele tipo', () => {
    const dias = juntarPorDia([
      linha('form', '2026-12-01', 30, 2), linha('zap', '2026-12-01', 20, 4),
      linha('form', '2026-12-02', 10, 0), linha('zap', '2026-12-02', 20, 6),
    ], tipos);
    const t = totaisPorTipo(dias);
    expect(t).toMatchObject({ aulas: 2, gastoAulas: 40, custoPorAula: 20, conversas: 10, gastoConversas: 40, custoPorConversa: 4 });
  });

  it('sem resultado o custo fica vazio (não divide por zero)', () => {
    const t = totaisPorTipo(juntarPorDia([linha('zap', '2026-12-01', 15, 0)], tipos));
    expect(t.custoPorConversa).toBeNull();
    expect(t.custoPorAula).toBeNull();
  });
});

describe('tiposParaMostrar', () => {
  it('mostra só o que rodou no período', () => {
    const dias = juntarPorDia([linha('zap', '2026-12-01', 15, 3), linha('form', '2026-12-01', 0, 0)], tipos);
    expect(tiposParaMostrar(dias, ['cadastro', 'conversa'])).toEqual(['conversa']);
  });

  it('unidade mista que rodou os dois mostra os dois, aulas primeiro', () => {
    const dias = juntarPorDia([linha('zap', '2026-12-01', 15, 3), linha('form', '2026-12-01', 10, 1)], tipos);
    expect(tiposParaMostrar(dias, ['conversa', 'cadastro'])).toEqual(['cadastro', 'conversa']);
  });

  it('período sem nada usa os tipos dos conjuntos ligados; sem nada, aulas', () => {
    expect(tiposParaMostrar([], ['conversa'])).toEqual(['conversa']);
    expect(tiposParaMostrar([], [])).toEqual(['cadastro']);
  });
});
