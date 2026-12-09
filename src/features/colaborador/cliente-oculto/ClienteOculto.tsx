import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardPen, Eye, Loader2, Pencil, Search, ThumbsDown, ThumbsUp, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import MainLayout from '@/components/layout/MainLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { JORNADA, OPCOES_GRADE, SECOES, type RespostaGrade } from './perguntas';
import { apagarVisita, dataBR, listarVisitas, montarRelatorio, type PlacarItem, type Visita } from './visitas';

const TODAS = '__todas__';

/** Colaboradores → Cliente Oculto: as visitas do time às unidades e o relatório. */
export default function ClienteOculto() {
  const { user, isAdmin } = useAuth();
  const [visitas, setVisitas] = useState<Visita[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState('');
  const [jornada, setJornada] = useState(TODAS);
  const [aberta, setAberta] = useState<Visita | null>(null);

  useEffect(() => {
    listarVisitas()
      .then(setVisitas)
      .catch(() => toast.error('Não consegui carregar as visitas.'))
      .finally(() => setCarregando(false));
  }, []);

  const jornadas = useMemo(() => [...new Set(visitas.map((v) => v.jornada))], [visitas]);
  const daJornada = useMemo(() => (jornada === TODAS ? visitas : visitas.filter((v) => v.jornada === jornada)), [visitas, jornada]);
  const filtradas = useMemo(() => {
    const t = busca.trim().toLowerCase();
    return t ? daJornada.filter((v) => `${v.unidade} ${v.nome}`.toLowerCase().includes(t)) : daJornada;
  }, [daJornada, busca]);
  const relatorio = useMemo(() => montarRelatorio(daJornada), [daJornada]);

  const apagar = async (v: Visita) => {
    if (!window.confirm(`Apagar a visita à unidade ${v.unidade} (${dataBR(v.data_aula)})? Não dá para desfazer.`)) return;
    try {
      await apagarVisita(v.id);
      setVisitas((l) => l.filter((x) => x.id !== v.id));
      setAberta(null);
      toast.success('Visita apagada.');
    } catch {
      toast.error('Não consegui apagar.');
    }
  };

  const podeMexer = (v: Visita) => v.user_id === user?.id || isAdmin;

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Cliente Oculto</h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Visitamos as unidades como clientes, sem avisar. Ao terminar a visita, preencha o formulário: uma resposta por
              visita. Só o time vê esta página.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/cliente-oculto/novo">
              <ClipboardPen className="mr-2 h-4 w-4" />
              Preencher formulário
            </Link>
          </Button>
        </div>

        <Tabs defaultValue="visitas">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TabsList>
              <TabsTrigger value="visitas">Visitas</TabsTrigger>
              <TabsTrigger value="relatorio">Relatório</TabsTrigger>
            </TabsList>
            {jornadas.length > 1 && (
              <Select value={jornada} onValueChange={setJornada}>
                <SelectTrigger className="w-[220px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={TODAS}>Todas as jornadas</SelectItem>
                  {jornadas.map((j) => (
                    <SelectItem key={j} value={j}>
                      {j}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          {carregando ? (
            <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Carregando…
            </p>
          ) : (
            <>
              <TabsContent value="visitas" className="mt-4 space-y-4">
                <div className="relative max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input className="pl-9" placeholder="Buscar por unidade ou pessoa" value={busca} onChange={(e) => setBusca(e.target.value)} />
                </div>
                {filtradas.length === 0 ? (
                  <Card className="p-10 text-center text-sm text-muted-foreground">
                    {visitas.length === 0
                      ? `Nenhuma visita registrada ainda na ${JORNADA.nome}. Fez uma visita? Clique em "Preencher formulário".`
                      : 'Nenhuma visita encontrada com essa busca.'}
                  </Card>
                ) : (
                  <Card className="overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Data da aula</TableHead>
                          <TableHead>Unidade</TableHead>
                          <TableHead>Quem visitou</TableHead>
                          <TableHead className="hidden md:table-cell">Jornada</TableHead>
                          <TableHead className="text-center">Itens com "Não"</TableHead>
                          <TableHead className="w-[120px]" />
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filtradas.map((v) => {
                          const naos = contarNaos(v);
                          return (
                            <TableRow key={v.id} className="cursor-pointer" onClick={() => setAberta(v)}>
                              <TableCell className="whitespace-nowrap">{dataBR(v.data_aula)}</TableCell>
                              <TableCell className="font-medium">{v.unidade}</TableCell>
                              <TableCell>{v.nome || '—'}</TableCell>
                              <TableCell className="hidden text-muted-foreground md:table-cell">{v.jornada}</TableCell>
                              <TableCell className="text-center">
                                <Badge variant={naos ? 'destructive' : 'secondary'}>{naos}</Badge>
                              </TableCell>
                              <TableCell onClick={(e) => e.stopPropagation()}>
                                <div className="flex justify-end gap-1">
                                  <Button variant="ghost" size="icon" title="Ver respostas" onClick={() => setAberta(v)}>
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  {podeMexer(v) && (
                                    <>
                                      <Button variant="ghost" size="icon" title="Corrigir" asChild>
                                        <Link to={`/cliente-oculto/novo?id=${v.id}`}>
                                          <Pencil className="h-4 w-4" />
                                        </Link>
                                      </Button>
                                      <Button variant="ghost" size="icon" title="Apagar" onClick={() => apagar(v)}>
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                    </>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="relatorio" className="mt-4">
                <RelatorioView visitas={daJornada} relatorio={relatorio} />
              </TabsContent>
            </>
          )}
        </Tabs>
      </div>

      <Dialog open={!!aberta} onOpenChange={(o) => !o && setAberta(null)}>
        <DialogContent className="max-h-[88vh] max-w-3xl overflow-y-auto">
          {aberta && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {aberta.unidade} · {dataBR(aberta.data_aula)}
                </DialogTitle>
                <p className="text-sm text-muted-foreground">
                  {aberta.nome || 'Sem nome'} · agendou em {dataBR(aberta.data_agendamento)} · {aberta.jornada}
                </p>
              </DialogHeader>
              <RespostasDaVisita v={aberta} />
            </>
          )}
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}

function contarNaos(v: Visita): number {
  let n = 0;
  for (const s of SECOES)
    for (const p of s.perguntas)
      if (p.tipo === 'grade') {
        const g = (v.respostas[p.id] ?? {}) as Record<string, RespostaGrade>;
        n += p.linhas.filter((l) => g[l.id] === 'nao').length;
      }
  return n;
}

function RespostasDaVisita({ v }: { v: Visita }) {
  return (
    <div className="space-y-6">
      {SECOES.map((s) => (
        <section key={s.titulo} className="space-y-3">
          <h3 className="border-b pb-1 text-sm font-semibold uppercase tracking-wide text-primary">{s.titulo}</h3>
          {s.perguntas.map((p) => {
            const r = v.respostas[p.id];
            if (p.tipo === 'grade') {
              const g = (r ?? {}) as Record<string, RespostaGrade>;
              return (
                <div key={p.id} className="space-y-1.5">
                  <p className="text-sm font-medium">{p.titulo}</p>
                  {p.linhas.map((l) => (
                    <div key={l.id} className="flex items-start justify-between gap-3 text-sm">
                      <span className="text-muted-foreground">{l.texto}</span>
                      <SeloResposta r={g[l.id]} />
                    </div>
                  ))}
                </div>
              );
            }
            const texto = typeof r === 'string' ? r.trim() : '';
            return (
              <div key={p.id} className="space-y-0.5">
                <p className="text-sm font-medium">{p.titulo}</p>
                <p className={cn('whitespace-pre-line text-sm', !texto && 'text-muted-foreground')}>{texto || 'Sem resposta'}</p>
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}

function SeloResposta({ r }: { r?: RespostaGrade }) {
  const nome = OPCOES_GRADE.find((o) => o.id === r)?.nome ?? 'Sem resposta';
  return (
    <span
      className={cn(
        'flex-none rounded-full px-2.5 py-0.5 text-xs font-medium',
        r === 'sim' && 'bg-emerald-100 text-emerald-800',
        r === 'nao' && 'bg-red-100 text-red-800',
        (r === 'na' || !r) && 'bg-muted text-muted-foreground',
      )}
    >
      {r === 'na' ? 'Não se aplica' : nome}
    </span>
  );
}

// ---------------------------------------------------------------- relatório

function RelatorioView({ visitas, relatorio: r }: { visitas: Visita[]; relatorio: ReturnType<typeof montarRelatorio> }) {
  if (!visitas.length) {
    return <Card className="p-10 text-center text-sm text-muted-foreground">O relatório aparece aqui assim que a primeira visita for registrada.</Card>;
  }
  const observados = r.itens.filter((i) => i.taxa !== null);
  const fortes = [...observados].filter((i) => i.taxa! >= 80).sort((a, b) => b.taxa! - a.taxa! || b.sim - a.sim);
  const fracos = [...observados].filter((i) => i.nao > 0).sort((a, b) => a.taxa! - b.taxa! || b.nao - a.nao);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Numero titulo="Visitas feitas" valor={r.visitas} />
        <Numero titulo="Unidades visitadas" valor={r.unidades.length} />
        <Numero titulo="Duração média da aula" valor={r.mediaDuracao !== null ? `${r.mediaDuracao} min` : '—'} />
        <Numero titulo="Alunos por aula (média)" valor={r.mediaAlunos ?? '—'} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 font-semibold text-emerald-700">
            <ThumbsUp className="h-4 w-4" /> Pontos positivos
          </h3>
          {fortes.length ? <ListaDeItens itens={fortes.slice(0, 10)} /> : <Vazio texto="Nenhum item com 80% ou mais de Sim ainda." />}
        </Card>
        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 font-semibold text-destructive">
            <ThumbsDown className="h-4 w-4" /> Pontos a melhorar
          </h3>
          {fracos.length ? <ListaDeItens itens={fracos.slice(0, 10)} mostrarUnidades /> : <Vazio texto="Nenhum item recebeu Não. 🎉" />}
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <Card className="overflow-hidden">
          <h3 className="px-5 pt-5 font-semibold">Unidades visitadas</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Unidade</TableHead>
                <TableHead className="text-center">Visitas</TableHead>
                <TableHead>Última aula</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {r.unidades.map((u) => (
                <TableRow key={u.unidade}>
                  <TableCell className="font-medium">{u.unidade}</TableCell>
                  <TableCell className="text-center">{u.visitas}</TableCell>
                  <TableCell>{dataBR(u.ultima)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <Card className="overflow-hidden">
          <h3 className="px-5 pt-5 font-semibold">Quem visitou</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Colaborador</TableHead>
                <TableHead className="text-center">Visitas</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {r.colaboradores.map((c) => (
                <TableRow key={c.nome}>
                  <TableCell>{c.nome}</TableCell>
                  <TableCell className="text-center">{c.visitas}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      <Card className="p-5">
        <h3 className="font-semibold">Placar de todos os itens observados</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          % de Sim entre as visitas que observaram o item. "Não se aplica / não observei" fica fora da conta.
        </p>
        <div className="space-y-6">
          {SECOES.filter((s) => r.itens.some((i) => i.secao === s.titulo)).map((s) => (
            <div key={s.titulo} className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">{s.titulo}</p>
              {r.itens
                .filter((i) => i.secao === s.titulo)
                .map((i) => (
                  <BarraItem key={i.texto} i={i} />
                ))}
            </div>
          ))}
        </div>
      </Card>

      {r.textos.map((t) => (
        <Card key={t.pergunta} className="p-5">
          <h3 className="mb-3 font-semibold">{t.pergunta}</h3>
          {t.respostas.length ? (
            <ul className="space-y-3">
              {t.respostas.map((x, k) => (
                <li key={k} className="border-l-2 border-primary/40 pl-3 text-sm">
                  <p className="whitespace-pre-line">{x.texto}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {x.unidade} · {x.nome || 'Sem nome'}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <Vazio texto="Ninguém respondeu ainda." />
          )}
        </Card>
      ))}
    </div>
  );
}

function Numero({ titulo, valor }: { titulo: string; valor: string | number }) {
  return (
    <Card className="p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{titulo}</p>
      <p className="mt-1 text-3xl font-bold">{valor}</p>
    </Card>
  );
}

function ListaDeItens({ itens, mostrarUnidades }: { itens: PlacarItem[]; mostrarUnidades?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {itens.map((i) => (
        <li key={i.texto} className="text-sm">
          <div className="flex items-start justify-between gap-3">
            <span>{i.texto}</span>
            <span className="flex-none font-semibold tabular-nums">{i.taxa}%</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {i.sim} Sim · {i.nao} Não
            {mostrarUnidades && i.unidadesComNao.length > 0 && ` · Não em: ${i.unidadesComNao.join(', ')}`}
          </p>
        </li>
      ))}
    </ul>
  );
}

function BarraItem({ i }: { i: PlacarItem }) {
  const cor = i.taxa === null ? 'bg-muted' : i.taxa >= 80 ? 'bg-emerald-500' : i.taxa >= 50 ? 'bg-amber-500' : 'bg-red-500';
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 text-sm sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto]">
      <span>{i.texto}</span>
      <div className="order-3 col-span-2 h-2 overflow-hidden rounded-full bg-muted sm:order-none sm:col-span-1">
        <div className={cn('h-full rounded-full', cor)} style={{ width: `${i.taxa ?? 0}%` }} />
      </div>
      <span className="w-28 text-right text-xs tabular-nums text-muted-foreground">
        {i.taxa === null ? 'não observado' : `${i.taxa}% · ${i.sim}/${i.sim + i.nao}`}
      </span>
    </div>
  );
}

function Vazio({ texto }: { texto: string }) {
  return <p className="text-sm text-muted-foreground">{texto}</p>;
}
