// Visitas de cliente oculto: leitura, gravação e as contas do relatório.
// O banco garante quem vê (só o time) e quem corrige/apaga (autor ou admin):
// RLS em public.cliente_oculto_visitas.

import type { SupabaseClient } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { SECOES, type RespostaGrade, type Respostas } from './perguntas';

/** A tabela é nova e ainda não está nos tipos gerados do Supabase. */
const db = supabase as unknown as SupabaseClient;

export interface Visita {
  id: string;
  user_id: string;
  jornada: string;
  nome: string;
  unidade: string;
  data_agendamento: string | null;
  data_aula: string | null;
  respostas: Respostas;
  created_at: string;
}

export type NovaVisita = Omit<Visita, 'id' | 'created_at'>;

export async function listarVisitas(): Promise<Visita[]> {
  const { data, error } = await db
    .from('cliente_oculto_visitas')
    .select('*')
    .order('data_aula', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Visita[];
}

export async function buscarVisita(id: string): Promise<Visita | null> {
  const { data, error } = await db.from('cliente_oculto_visitas').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data as Visita | null;
}

export async function salvarVisita(v: NovaVisita, id?: string): Promise<void> {
  const { error } = id
    ? await db.from('cliente_oculto_visitas').update(v).eq('id', id)
    : await db.from('cliente_oculto_visitas').insert(v);
  if (error) throw error;
}

export async function apagarVisita(id: string): Promise<void> {
  const { error } = await db.from('cliente_oculto_visitas').delete().eq('id', id);
  if (error) throw error;
}

/** "2026-11-30" → "30/11/2026". */
export const dataBR = (iso: string | null) => (iso ? iso.slice(0, 10).split('-').reverse().join('/') : '—');

// ---------------------------------------------------------------- relatório

export interface PlacarItem {
  secao: string;
  texto: string;
  sim: number;
  nao: number;
  na: number;
  /** % de Sim entre quem observou (Sim + Não). Nulo se ninguém observou. */
  taxa: number | null;
  /** Unidades em que o item teve "Não". */
  unidadesComNao: string[];
}

export interface Relatorio {
  visitas: number;
  unidades: { unidade: string; visitas: number; ultima: string | null }[];
  colaboradores: { nome: string; visitas: number }[];
  itens: PlacarItem[];
  mediaDuracao: number | null;
  mediaAlunos: number | null;
  textos: { pergunta: string; respostas: { unidade: string; nome: string; texto: string }[] }[];
}

const TEXTOS_DO_RELATORIO = ['boa_pratica', 'melhoria', 'problemas_estrutura', 'fachada'];

const media = (ns: number[]) => (ns.length ? Math.round((ns.reduce((a, b) => a + b, 0) / ns.length) * 10) / 10 : null);

export function montarRelatorio(visitas: Visita[]): Relatorio {
  const porUnidade = new Map<string, { visitas: number; ultima: string | null }>();
  const porPessoa = new Map<string, number>();
  for (const v of visitas) {
    const u = porUnidade.get(v.unidade) ?? { visitas: 0, ultima: null };
    u.visitas += 1;
    if (v.data_aula && (!u.ultima || v.data_aula > u.ultima)) u.ultima = v.data_aula;
    porUnidade.set(v.unidade, u);
    const nome = v.nome.trim() || 'Sem nome';
    porPessoa.set(nome, (porPessoa.get(nome) ?? 0) + 1);
  }

  const itens: PlacarItem[] = [];
  const numeros = (id: string) =>
    visitas.map((v) => Number(String(v.respostas[id] ?? '').replace(',', '.'))).filter((n) => Number.isFinite(n) && n > 0);
  const textos: Relatorio['textos'] = [];

  for (const s of SECOES) {
    for (const p of s.perguntas) {
      if (p.tipo === 'grade') {
        for (const l of p.linhas) {
          const item: PlacarItem = { secao: s.titulo, texto: l.texto, sim: 0, nao: 0, na: 0, taxa: null, unidadesComNao: [] };
          for (const v of visitas) {
            const r = (v.respostas[p.id] as Record<string, RespostaGrade> | undefined)?.[l.id];
            if (r === 'sim') item.sim += 1;
            else if (r === 'nao') {
              item.nao += 1;
              if (!item.unidadesComNao.includes(v.unidade)) item.unidadesComNao.push(v.unidade);
            } else if (r === 'na') item.na += 1;
          }
          const observadas = item.sim + item.nao;
          item.taxa = observadas ? Math.round((item.sim / observadas) * 100) : null;
          itens.push(item);
        }
      }
    }
  }

  const perguntas = SECOES.flatMap((s) => s.perguntas);
  for (const id of TEXTOS_DO_RELATORIO) {
    const p = perguntas.find((x) => x.id === id);
    if (!p) continue;
    textos.push({
      pergunta: p.titulo,
      respostas: visitas
        .map((v) => ({ unidade: v.unidade, nome: v.nome, texto: String(v.respostas[id] ?? '').trim() }))
        .filter((r) => r.texto),
    });
  }

  return {
    visitas: visitas.length,
    unidades: [...porUnidade.entries()]
      .map(([unidade, u]) => ({ unidade, ...u }))
      .sort((a, b) => b.visitas - a.visitas || a.unidade.localeCompare(b.unidade, 'pt-BR')),
    colaboradores: [...porPessoa.entries()]
      .map(([nome, n]) => ({ nome, visitas: n }))
      .sort((a, b) => b.visitas - a.visitas || a.nome.localeCompare(b.nome, 'pt-BR')),
    itens,
    mediaDuracao: media(numeros('duracao_min')),
    mediaAlunos: media(numeros('qtd_alunos')),
    textos,
  };
}

