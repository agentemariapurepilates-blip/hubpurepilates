import { Fragment, type ReactNode } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { ArtigoShell, Capa, Destaque, Faq, Lista, P, PS, Passo, SecHead, Secao } from './artigoUI';
import { ARTIGOS_EM_TEXTO } from './artigosEmTexto';

/**
 * PurePedia — página dos artigos escritos em texto (pasta `textos/`).
 *
 * Marcação aceita, um bloco por parágrafo (separados por linha em branco):
 *   ## Título de seção        ### Subtítulo
 *   - item de lista           1. passo numerado
 *   > Título: aviso em destaque
 *   | coluna | coluna |       (a primeira linha é o cabeçalho)
 *   ? Pergunta  (a resposta vem nas linhas seguintes do mesmo bloco)
 * Dentro do texto, **negrito**.
 */

const rico = (texto: string): ReactNode =>
  texto.split('**').map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : <Fragment key={i}>{t}</Fragment>));

const Tabela = ({ linhas }: { linhas: string[][] }) => (
  <div className="mb-5 overflow-x-auto bg-white" style={{ border: `1px solid ${PS.line}`, borderRadius: PS.cardSm }}>
    <table className="w-full border-collapse text-left text-[0.92rem]" style={{ color: PS.inkSoft }}>
      <thead>
        <tr style={{ background: PS.red }}>
          {linhas[0].map((c, i) => (
            <th key={i} className="px-4 py-2.5 font-bold text-white">{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {linhas.slice(1).map((linha, i) => (
          <tr key={i} style={{ borderTop: `1px solid ${PS.line}` }}>
            {linha.map((c, j) => (
              <td key={j} className="px-4 py-2.5 align-top">{rico(c)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const bloco = (texto: string, chave: number): ReactNode => {
  const linhas = texto.split('\n');
  if (texto.startsWith('### ')) {
    return (
      <h3 key={chave} className="mb-3 mt-7 text-[1.15rem] font-extrabold" style={{ color: PS.ink }}>
        {texto.slice(4)}
      </h3>
    );
  }
  if (texto.startsWith('- ')) {
    return (
      <div key={chave} className="mb-5">
        <Lista itens={linhas.map((l) => rico(l.slice(2)))} />
      </div>
    );
  }
  if (/^\d+\. /.test(texto)) {
    return (
      <div key={chave} className="pl-1">
        {linhas.map((l) => {
          const [, n, t] = l.match(/^(\d+)\. (.*)$/) ?? [];
          return <Passo key={n} numero={Number(n)} titulo={<span className="font-semibold">{rico(t)}</span>} />;
        })}
      </div>
    );
  }
  if (texto.startsWith('> ')) {
    const corpo = linhas.map((l) => l.replace(/^> /, '')).join(' ');
    const corte = corpo.indexOf(': ');
    return (
      <div key={chave} className="my-6">
        <Destaque titulo={corpo.slice(0, corte)}>{rico(corpo.slice(corte + 2))}</Destaque>
      </div>
    );
  }
  if (texto.startsWith('|')) {
    return <Tabela key={chave} linhas={linhas.map((l) => l.split('|').slice(1, -1).map((c) => c.trim()))} />;
  }
  if (texto.startsWith('? ')) {
    return (
      <div key={chave} className="mb-3">
        <Faq pergunta={linhas[0].slice(2)}>{rico(linhas.slice(1).join(' '))}</Faq>
      </div>
    );
  }
  return <P key={chave}>{rico(texto)}</P>;
};

const ArtigoTexto = () => {
  const { slug } = useParams();
  const artigo = ARTIGOS_EM_TEXTO.find((a) => a.slug === slug);
  if (!artigo) return <Navigate to="/purepedia" replace />;

  const secoes = artigo.texto.trim().split(/^## /m).filter((s) => s.trim());

  return (
    <ArtigoShell>
      <Capa eyebrow={artigo.eyebrow} titulo={artigo.title} resumo={artigo.resumo} />
      {secoes.map((secao, i) => {
        const [titulo, ...resto] = secao.split('\n');
        return (
          <Secao key={i} tom={i % 2 ? 'cinza' : 'branco'}>
            <SecHead titulo={titulo} />
            {resto.join('\n').replace(/^(### .*)$/gm, '$1\n').trim().split(/\n{2,}/).map(bloco)}
          </Secao>
        );
      })}
    </ArtigoShell>
  );
};

export default ArtigoTexto;
