// Port de "Dashboard Ads - Unidades"/src/app/dashboard/_components/chart-daily.tsx.
// Removido o "use client" (Vite é todo client-side).
//
// Desde 09/12/2026: aulas (formulário) e conversas iniciadas (WhatsApp) são séries
// separadas; cada uma só aparece quando a unidade tem esse tipo no período.

import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from 'recharts';

type Row = { date: string; spend: number; aulas: number; conversas: number };

type Props = { rows: Row[]; mostraAulas?: boolean; mostraConversas?: boolean };

const SERIES = [
  { key: 'aulas', name: 'Aulas experimentais', cor: '#231F20' },
  { key: 'conversas', name: 'Conversas iniciadas', cor: '#7D7C7C' },
] as const;

export function ChartDaily({ rows, mostraAulas = true, mostraConversas = false }: Props) {
  if (rows.length === 0) return <div className="text-sm text-pure-gray">Sem dados para o período.</div>;
  const useBars = rows.length <= 14;
  const series = SERIES.filter((s) => (s.key === 'aulas' ? mostraAulas : mostraConversas));
  const legenda = series.length > 1 ? <Legend wrapperStyle={{ fontSize: 12 }} /> : null;

  if (useBars) {
    return (
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={rows}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#7D7C7C' }} tickFormatter={(d) => d.slice(5)} />
          <YAxis yAxisId="spend" tick={{ fontSize: 11, fill: '#7D7C7C' }} />
          <YAxis yAxisId="results" orientation="right" tick={{ fontSize: 11, fill: '#7D7C7C' }} allowDecimals={false} />
          <Tooltip />
          {legenda}
          <Bar yAxisId="spend" dataKey="spend" name="Gasto (R$)" fill="#C12030" />
          {series.map((s) => (
            <Bar key={s.key} yAxisId="results" dataKey={s.key} name={s.name} fill={s.cor} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={rows}>
        <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
        <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#7D7C7C' }} tickFormatter={(d) => d.slice(5)} />
        <YAxis yAxisId="spend" tick={{ fontSize: 11, fill: '#7D7C7C' }} />
        <YAxis yAxisId="results" orientation="right" tick={{ fontSize: 11, fill: '#7D7C7C' }} allowDecimals={false} />
        <Tooltip />
        {legenda}
        <Line yAxisId="spend" dataKey="spend" name="Gasto (R$)" stroke="#C12030" dot={false} />
        {series.map((s) => (
          <Line key={s.key} yAxisId="results" dataKey={s.key} name={s.name} stroke={s.cor} dot={false} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
