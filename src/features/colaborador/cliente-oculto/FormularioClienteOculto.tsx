import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, Loader2, Send } from 'lucide-react';
import { toast } from 'sonner';
import MainLayout from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useUnits } from '@/features/colaborador/indicadores/hooks/useUnits';
import { JORNADA, OPCOES_GRADE, SECOES, pendencias, type Pergunta, type RespostaGrade, type Respostas } from './perguntas';
import { buscarVisita, salvarVisita } from './visitas';

/** Formulário de cliente oculto (cópia do Google Forms). ?id=… abre uma visita para corrigir. */
export default function FormularioClienteOculto() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const editandoId = params.get('id') ?? undefined;
  const { data: unidadesDoHub } = useUnits();

  const [nome, setNome] = useState('');
  const [unidade, setUnidade] = useState('');
  const [dataAgendamento, setDataAgendamento] = useState('');
  const [dataAula, setDataAula] = useState('');
  const [jornada, setJornada] = useState(JORNADA.nome);
  const [respostas, setRespostas] = useState<Respostas>({});
  const [carregando, setCarregando] = useState(!!editandoId);
  const [enviando, setEnviando] = useState(false);
  const [tentouEnviar, setTentouEnviar] = useState(false);

  // Visita nova: o nome vem do perfil. Correção: carrega o que já foi enviado.
  useEffect(() => {
    if (!user) return;
    if (editandoId) {
      buscarVisita(editandoId)
        .then((v) => {
          if (!v) {
            toast.error('Visita não encontrada.');
            navigate('/cliente-oculto');
            return;
          }
          setNome(v.nome);
          setUnidade(v.unidade);
          setDataAgendamento(v.data_agendamento ?? '');
          setDataAula(v.data_aula ?? '');
          setJornada(v.jornada);
          setRespostas(v.respostas ?? {});
        })
        .catch(() => toast.error('Não consegui abrir a visita.'))
        .finally(() => setCarregando(false));
    } else {
      supabase
        .from('profiles')
        .select('full_name')
        .eq('user_id', user.id)
        .maybeSingle()
        .then(({ data }) => setNome((atual) => atual || data?.full_name || ''));
    }
  }, [user, editandoId, navigate]);

  const nomesDeUnidades = useMemo(() => (unidadesDoHub ?? []).map((u) => u.name), [unidadesDoHub]);

  const faltam = useMemo(() => {
    const f: string[] = [];
    if (!unidade.trim()) f.push('Qual unidade você visitou?');
    if (!dataAgendamento) f.push('Em que data você fez o agendamento?');
    if (!dataAula) f.push('Em que data foi a aula?');
    return [...f, ...pendencias(respostas)];
  }, [unidade, dataAgendamento, dataAula, respostas]);

  const responder = (id: string, valor: Respostas[string]) => setRespostas((r) => ({ ...r, [id]: valor }));

  const enviar = async () => {
    setTentouEnviar(true);
    if (faltam.length) {
      toast.error(`Falta responder: ${faltam[0]}${faltam.length > 1 ? ` (e mais ${faltam.length - 1})` : ''}`);
      return;
    }
    if (!user) return;
    setEnviando(true);
    try {
      await salvarVisita(
        {
          user_id: user.id,
          jornada,
          nome: nome.trim(),
          unidade: unidade.trim(),
          data_agendamento: dataAgendamento || null,
          data_aula: dataAula || null,
          respostas,
        },
        editandoId,
      );
      toast.success(editandoId ? 'Visita corrigida.' : 'Visita registrada. Obrigada!');
      navigate('/cliente-oculto');
    } catch {
      toast.error('Não consegui salvar. Tente de novo.');
    } finally {
      setEnviando(false);
    }
  };

  const faltaEsta = (titulo: string) => tentouEnviar && faltam.includes(titulo);

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-5 pb-16">
        <Link to="/cliente-oculto" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Voltar para as visitas
        </Link>

        <Card className="overflow-hidden">
          <div className="h-2 bg-primary" />
          <div className="space-y-3 p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Pure Pilates · Uso interno da franqueadora</p>
            <h1 className="text-2xl font-bold">
              {jornada} | {JORNADA.titulo}
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">{JORNADA.abertura}</p>
            <p className="text-xs text-muted-foreground">
              <span className="text-destructive">*</span> Obrigatória
            </p>
          </div>
        </Card>

        {carregando ? (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Carregando a visita…
          </p>
        ) : (
          <>
            <Card className="space-y-6 p-6">
              <Campo titulo="Seu nome completo">
                <Input value={nome} onChange={(e) => setNome(e.target.value)} />
              </Campo>
              <Campo titulo="Qual unidade você visitou?" obrigatoria falta={faltaEsta('Qual unidade você visitou?')}>
                <Input
                  list="cliente-oculto-unidades"
                  value={unidade}
                  onChange={(e) => setUnidade(e.target.value)}
                  placeholder="Digite para buscar a unidade"
                />
                <datalist id="cliente-oculto-unidades">
                  {nomesDeUnidades.map((n) => (
                    <option key={n} value={n} />
                  ))}
                </datalist>
              </Campo>
              <div className="grid gap-6 sm:grid-cols-2">
                <Campo
                  titulo="Em que data você fez o agendamento?"
                  obrigatoria
                  falta={faltaEsta('Em que data você fez o agendamento?')}
                >
                  <Input type="date" value={dataAgendamento} onChange={(e) => setDataAgendamento(e.target.value)} />
                </Campo>
                <Campo titulo="Em que data foi a aula?" obrigatoria falta={faltaEsta('Em que data foi a aula?')}>
                  <Input type="date" value={dataAula} onChange={(e) => setDataAula(e.target.value)} />
                </Campo>
              </div>
            </Card>

            {SECOES.map((s) => (
              <section key={s.titulo} className="space-y-3">
                <div className="rounded-lg bg-primary px-5 py-3 text-primary-foreground">
                  <h2 className="font-semibold">{s.titulo}</h2>
                  {s.descricao && <p className="mt-0.5 text-sm opacity-90">{s.descricao}</p>}
                </div>
                <Card className="space-y-7 p-6">
                  {s.perguntas.map((p) => (
                    <PerguntaDoForm
                      key={p.id}
                      p={p}
                      valor={respostas[p.id]}
                      falta={faltaEsta(p.titulo)}
                      onChange={(v) => responder(p.id, v)}
                    />
                  ))}
                </Card>
              </section>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3">
              {tentouEnviar && faltam.length > 0 ? (
                <p className="text-sm text-destructive">
                  {faltam.length === 1 ? 'Falta 1 resposta obrigatória.' : `Faltam ${faltam.length} respostas obrigatórias.`} Elas estão
                  marcadas em vermelho.
                </p>
              ) : (
                <span />
              )}
              <Button size="lg" onClick={enviar} disabled={enviando}>
                {enviando ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                {editandoId ? 'Salvar correção' : 'Enviar visita'}
              </Button>
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
}

function Campo({
  titulo,
  obrigatoria,
  falta,
  children,
}: {
  titulo: string;
  obrigatoria?: boolean;
  falta?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cn('space-y-2', falta && 'rounded-md ring-1 ring-destructive ring-offset-4 ring-offset-card')}>
      <Label className="text-[15px] font-medium leading-snug">
        {titulo}
        {obrigatoria && <span className="ml-1 text-destructive">*</span>}
      </Label>
      {children}
      {falta && <p className="text-xs text-destructive">Esta pergunta é obrigatória.</p>}
    </div>
  );
}

function PerguntaDoForm({
  p,
  valor,
  falta,
  onChange,
}: {
  p: Pergunta;
  valor: Respostas[string] | undefined;
  falta: boolean;
  onChange: (v: Respostas[string]) => void;
}) {
  if (p.tipo === 'grade') {
    const g = (valor ?? {}) as Record<string, RespostaGrade>;
    return (
      <Campo titulo={p.titulo} obrigatoria={p.obrigatoria} falta={falta}>
        <div className="divide-y rounded-md border">
          {p.linhas.map((l) => (
            <div key={l.id} className="flex flex-col gap-2 px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm">{l.texto}</span>
              <div className="flex flex-none gap-1.5">
                {OPCOES_GRADE.map((o) => {
                  const marcado = g[l.id] === o.id;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => onChange({ ...g, [l.id]: o.id })}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                        marcado
                          ? o.id === 'sim'
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : o.id === 'nao'
                              ? 'border-destructive bg-destructive text-destructive-foreground'
                              : 'border-foreground/60 bg-muted text-foreground'
                          : 'text-muted-foreground hover:border-foreground/40 hover:text-foreground',
                      )}
                    >
                      {marcado && <Check className="h-3 w-3" />}
                      {o.id === 'na' ? 'Não se aplica' : o.nome}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Campo>
    );
  }
  if (p.tipo === 'numero') {
    return (
      <Campo titulo={p.titulo} obrigatoria={p.obrigatoria} falta={falta}>
        <Input
          type="number"
          min={0}
          inputMode="numeric"
          className="max-w-[160px]"
          value={(valor as string) ?? ''}
          onChange={(e) => onChange(e.target.value)}
        />
      </Campo>
    );
  }
  return (
    <Campo titulo={p.titulo} obrigatoria={p.obrigatoria} falta={falta}>
      <Textarea rows={3} value={(valor as string) ?? ''} onChange={(e) => onChange(e.target.value)} placeholder="Sua resposta" />
    </Campo>
  );
}
