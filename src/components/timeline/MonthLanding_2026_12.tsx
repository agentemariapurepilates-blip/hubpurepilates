import { useState, useEffect, useRef, ReactNode } from 'react';
import AnimatedSection from './AnimatedSection';
import { cn } from '@/lib/utils';
import {
  ChevronLeft, ChevronRight, TrendingUp, Instagram, Music2, GraduationCap, Sparkles, Gift,
  CalendarDays, Star, Users, ShoppingBag, Clapperboard, Rocket,
} from 'lucide-react';
import logoPure from '@/assets/logo-pure-pilates.png';
import aulaoConviteManha from '@/assets/dez26/aulao-convite-manha.jpg';
import aulaoConviteTarde from '@/assets/dez26/aulao-convite-tarde.jpg';
import aulao2711 from '@/assets/dez26/aulao-2711.jpg';
import aulaoInstrutoras from '@/assets/dez26/aulao-instrutoras.jpg';
import aulaoGrupo from '@/assets/dez26/aulao-grupo.jpg';
import janeiroVisual from '@/assets/dez26/janeiro-sem-dor-visual.jpg';
import janeiroFilme from '@/assets/dez26/janeiro-sem-dor-filme.jpg';
import reajuste1 from '@/assets/dez26/reajuste-1.jpg';
import reajuste2 from '@/assets/dez26/reajuste-2.jpg';
import reajuste3 from '@/assets/dez26/reajuste-3.jpg';
import reajuste4 from '@/assets/dez26/reajuste-4.jpg';
import fotoGianecchini from '@/assets/dez26/gianecchini.jpg';

/* ══════════════════════════════════════════════════════════════════════════
   TIMELINE Nº 12 · DEZEMBRO 2026 — EDIÇÃO ESPECIAL DE FIM DE ANO
   Clima natalino: noite cor de vinho, varal de luzes piscando no topo de
   todas as abas, neve caindo devagar e o dourado como brilho de festa.
   Conteúdo do deck "Timeline de Dezembro · Updates de Marketing" (17/12) e,
   nas redes sociais, do documento "Top 3 posts".
   ══════════════════════════════════════════════════════════════════════════ */

type TabKey = 'capa' | 'resultados' | 'dezembro' | 'social' | 'academy' | 'vemai';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'capa', label: 'Capa' },
  { key: 'resultados', label: 'Resultados de novembro' },
  { key: 'dezembro', label: 'Prévia de dezembro' },
  { key: 'social', label: 'Redes Sociais' },
  { key: 'academy', label: 'Academy' },
  { key: 'vemai', label: '★ Vem aí 2027' },
];

/* ── paleta da edição ────────────────────────────────────────────────── */
const NOITE = '#160a0e';        // fundo
const CARTAO = '#22111a';       // cartão
const CARTAO_CLARO = '#2e1620';
const VERMELHO = '#C12030';
const VERMELHO_VIVO = '#E0293B';
const DOURADO = '#E9B95B';
const PINHEIRO = '#1E5A3D';
const PINHEIRO_CLARO = '#4FA374';
const CREME = '#F6EBDD';

/** Virada do ano: a contagem da capa mira 01/01/2027, 00h de Brasília. */
const ANO_NOVO = new Date('2027-01-01T00:00:00-03:00');

const igEmbed = (codigo: string) => `https://www.instagram.com/p/${codigo}/embed`;

const SUMARIO: { key: TabKey; titulo: string; desc: string }[] = [
  { key: 'resultados', titulo: 'Resultados de novembro', desc: 'A Black Sem Dor, os studios por safra e o Pure Pass no melhor mês do ano.' },
  { key: 'dezembro', titulo: 'Prévia de dezembro', desc: 'De 1 a 17/12: volume no patamar de novembro e conversão ainda amadurecendo.' },
  { key: 'social', titulo: 'Redes Sociais', desc: '2.892 novos seguidores, os três posts que mais engajaram e o TikTok.' },
  { key: 'academy', titulo: 'Academy', desc: 'A Academy dentro do App e o último Aulão de instrutores do ano.' },
  { key: 'vemai', titulo: 'Vem aí 2027', desc: 'Janeiro sem Dor, reajuste, Reynaldo Gianecchini e o plano do ano.' },
];

/* ══════════════════════════════════════════════════════════════════════
   ESTILOS E ANIMAÇÕES — tudo em CSS, e respeita quem pede menos movimento
   ══════════════════════════════════════════════════════════════════════ */
const estilosNatal = `
@keyframes nl-pisca {
  0%, 100% { opacity: 1; filter: brightness(1.15); }
  45% { opacity: .35; filter: brightness(.6); }
  55% { opacity: .4; filter: brightness(.65); }
}
@keyframes nl-neve {
  from { transform: translate3d(0, -10vh, 0); }
  to { transform: translate3d(var(--nl-deriva, 20px), 110vh, 0); }
}
@keyframes nl-balanco { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
@keyframes nl-brilho { 0%, 100% { opacity: .55; transform: scale(.9); } 50% { opacity: 1; transform: scale(1.1); } }
@keyframes nl-letra { from { opacity: 0; transform: translateY(.4em); filter: blur(6px); } to { opacity: 1; transform: none; filter: none; } }

.nl-lampada { animation: nl-pisca var(--nl-ritmo, 1.6s) ease-in-out infinite; animation-delay: var(--nl-atraso, 0s); }
.nl-floco { animation: nl-neve var(--nl-queda, 14s) linear infinite; animation-delay: var(--nl-atraso, 0s); }
.nl-balanco { animation: nl-balanco 3.2s ease-in-out infinite; transform-origin: top center; }
.nl-brilho { animation: nl-brilho 2.4s ease-in-out infinite; }
.nl-letra { display: inline-block; opacity: 0; animation: nl-letra .8s cubic-bezier(.2,.8,.2,1) forwards; }

@media (prefers-reduced-motion: reduce) {
  .nl-lampada, .nl-balanco, .nl-brilho { animation: none !important; }
  .nl-floco { display: none !important; }
  .nl-letra { animation: none !important; opacity: 1; }
}
`;

/* ══════════════════════════════════════════════════════════════════════
   LUZES DE NATAL — um varal de lâmpadas que pisca em todas as abas
   ══════════════════════════════════════════════════════════════════════ */
/** Bolinhas amarelas, em três tons quentes para o varal não ficar chapado. */
const CORES_LUZ = ['#FFD23F', '#FFE27A', '#FFC21A'];

/**
 * Varal com `voltas` curvas penduradas. O fio é um SVG esticado na largura;
 * as lâmpadas ficam em porcentagem sobre a curva, então funciona em qualquer tela.
 */
const VaralDeLuzes = ({ voltas = 5, porVolta = 6, altura = 54, className }: {
  voltas?: number; porVolta?: number; altura?: number; className?: string;
}) => {
  const queda = altura * 0.5; // quanto o fio cai no meio de cada volta
  const topo = 6;
  const caminho = Array.from({ length: voltas }, (_, v) => {
    const x0 = (v / voltas) * 1000;
    const x1 = ((v + 1) / voltas) * 1000;
    const meio = (x0 + x1) / 2;
    return `${v === 0 ? `M${x0},${topo}` : ''} Q${meio},${topo + queda * 2} ${x1},${topo}`;
  }).join(' ');

  const lampadas: { x: number; y: number; cor: string; atraso: number; ritmo: number }[] = [];
  for (let v = 0; v < voltas; v++) {
    for (let i = 1; i <= porVolta; i++) {
      const t = i / (porVolta + 1);
      const x = ((v + t) / voltas) * 100;
      // curva quadrática: y = topo + queda * 4t(1-t)
      const y = topo + queda * 4 * t * (1 - t);
      const n = v * porVolta + i;
      lampadas.push({
        x,
        y,
        cor: CORES_LUZ[n % CORES_LUZ.length],
        atraso: ((n * 37) % 19) / 10,
        ritmo: 1.2 + ((n * 13) % 9) / 10,
      });
    }
  }

  return (
    <div className={cn('pointer-events-none relative w-full select-none', className)} style={{ height: altura + 14 }} aria-hidden>
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 1000 ${altura + 14}`} preserveAspectRatio="none">
        <path d={caminho} fill="none" stroke="#5a4636" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {lampadas.map((l, i) => (
        <span key={i} className="absolute" style={{ left: `${l.x}%`, top: l.y, transform: 'translateX(-50%)' }}>
          {/* bolinha de luz amarela */}
          <span
            className="nl-lampada block h-[14px] w-[14px] sm:h-[16px] sm:w-[16px] rounded-full -translate-y-1/2"
            style={{
              background: `radial-gradient(circle at 35% 30%, #FFFBE6 0%, ${l.cor} 45%, #E8A400 100%)`,
              boxShadow: `0 0 10px 3px ${l.cor}dd, 0 0 28px 10px ${l.cor}66, 0 0 60px 18px ${l.cor}22`,
              ['--nl-atraso' as string]: `${l.atraso}s`,
              ['--nl-ritmo' as string]: `${l.ritmo}s`,
            }}
          />
        </span>
      ))}
    </div>
  );
};

/* ── árvore de Natal com bolinhas acesas e estrela no topo ───────────── */
const BOLAS_ARVORE: [number, number, string][] = [
  [50, 30, '#FFD23F'], [42, 44, VERMELHO_VIVO], [58, 47, '#FFE27A'], [36, 60, '#FFC21A'], [50, 58, '#FFF4D6'],
  [64, 62, VERMELHO_VIVO], [30, 76, '#FFE27A'], [44, 74, VERMELHO_VIVO], [57, 77, '#FFD23F'], [70, 78, '#FFF4D6'],
];

const ArvoreDeNatal = ({ tamanho = 120, className }: { tamanho?: number; className?: string }) => (
  <div className={cn('pointer-events-none relative select-none', className)} style={{ width: tamanho, height: tamanho * 1.25 }} aria-hidden>
    <svg viewBox="0 0 100 125" className="absolute inset-0 h-full w-full">
      <rect x="44" y="98" width="12" height="16" rx="2" fill="#6b3f22" />
      <path d="M50 14 L22 50 L34 50 L14 76 L28 76 L8 100 L92 100 L72 76 L86 76 L66 50 L78 50 Z" fill={PINHEIRO} />
      <path d="M50 14 L22 50 L34 50 L14 76 L28 76 L8 100 L50 100 Z" fill="#174a32" />
      {/* festão dourado */}
      <path d="M30 46 Q50 56 70 44 M22 70 Q50 84 78 68 M14 94 Q50 108 86 92" fill="none" stroke={DOURADO} strokeWidth="1.6" strokeDasharray="3 3" opacity=".8" />
    </svg>
    {/* estrela */}
    <Star
      className="nl-brilho absolute left-1/2 -translate-x-1/2"
      style={{ top: -tamanho * 0.02, width: tamanho * 0.22, height: tamanho * 0.22, color: '#FFD23F', filter: 'drop-shadow(0 0 8px #FFD23F)' }}
      fill="#FFD23F"
    />
    {/* bolinhas acesas */}
    {BOLAS_ARVORE.map(([x, y, cor], i) => (
      <span
        key={i}
        className="nl-lampada absolute rounded-full"
        style={{
          left: `${x}%`, top: `${(y / 125) * 100}%`, width: tamanho * 0.07, height: tamanho * 0.07,
          transform: 'translate(-50%, -50%)', background: cor, boxShadow: `0 0 6px 2px ${cor}aa`,
          ['--nl-atraso' as string]: `${(i * 0.37) % 1.6}s`, ['--nl-ritmo' as string]: `${1.3 + (i % 4) * 0.3}s`,
        }}
      />
    ))}
  </div>
);

/* ── gorrinho de Papai Noel para pendurar no canto das coisas ─────────── */
const Gorro = ({ tamanho = 56, className, style }: { tamanho?: number; className?: string; style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 100 80"
    width={tamanho}
    height={tamanho * 0.8}
    className={cn('pointer-events-none select-none drop-shadow-[0_4px_6px_rgba(0,0,0,.45)]', className)}
    style={style}
    aria-hidden
  >
    <path d="M14 62 C20 30 44 6 72 10 C86 12 92 26 88 40 C82 30 74 26 66 30 C60 40 62 52 64 62 Z" fill={VERMELHO} />
    <path d="M14 62 C20 30 44 6 72 10 C60 14 44 30 38 62 Z" fill="#a3172a" opacity=".55" />
    <rect x="6" y="56" width="66" height="16" rx="8" fill="#FFF7EC" />
    <circle cx="89" cy="44" r="9" fill="#FFF7EC" />
  </svg>
);

/** Põe um gorrinho no canto de cima, à esquerda, de qualquer bloco. */
const ComGorro = ({ children, className, lado = 'esquerda' }: { children: ReactNode; className?: string; lado?: 'esquerda' | 'direita' }) => (
  <div className={cn('relative', className)}>
    {children}
    <Gorro
      tamanho={58}
      className="absolute z-20"
      style={lado === 'esquerda'
        ? { top: -26, left: -14, transform: 'rotate(-24deg)' }
        : { top: -26, right: -14, transform: 'rotate(24deg) scaleX(-1)' }}
    />
  </div>
);

/** Fileira de árvores de tamanhos variados para o pé de um bloco. */
const Floresta = () => (
  <div className="pointer-events-none relative flex items-end justify-between gap-2 px-3 sm:px-8 -mb-2" aria-hidden>
    {[64, 96, 52, 118, 70, 0, 84, 58, 104, 66].map((t, i) =>
      t === 0
        ? <span key={i} className="flex-1" />
        : <ArvoreDeNatal key={i} tamanho={t} className={cn(i % 3 === 2 && 'hidden sm:block', i > 6 && 'hidden md:block')} />,
    )}
  </div>
);

/* ── neve caindo devagar no fundo ────────────────────────────────────── */
const FLOCOS = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 29.3) % 100,
  tamanho: 2 + ((i * 7) % 5),
  queda: 11 + ((i * 11) % 13),
  atraso: -((i * 5.7) % 24),
  deriva: ((i % 2 ? 1 : -1) * (10 + ((i * 17) % 40))),
  opacidade: 0.25 + ((i * 3) % 6) / 12,
}));

const Neve = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
    {FLOCOS.map((f, i) => (
      <span
        key={i}
        className="nl-floco absolute top-0 rounded-full bg-white"
        style={{
          left: `${f.left}%`,
          width: f.tamanho,
          height: f.tamanho,
          opacity: f.opacidade,
          filter: 'blur(.4px)',
          ['--nl-queda' as string]: `${f.queda}s`,
          ['--nl-atraso' as string]: `${f.atraso}s`,
          ['--nl-deriva' as string]: `${f.deriva}px`,
        }}
      />
    ))}
  </div>
);

/* ── hook de entrada em tela ─────────────────────────────────────────── */
function useNaTela<T extends HTMLElement>(limite = 0.25) {
  const ref = useRef<T>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true);
          obs.unobserve(el);
        }
      },
      { threshold: limite },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [limite]);
  return { ref, visivel };
}

/* ── contador com separador de milhar pt-BR ──────────────────────────── */
const Contador = ({
  ate, decimais = 0, sufixo = '', prefixo = '', duracao = 1800, className,
}: { ate: number; decimais?: number; sufixo?: string; prefixo?: string; duracao?: number; className?: string }) => {
  const { ref, visivel } = useNaTela<HTMLSpanElement>(0.3);
  const [valor, setValor] = useState(0);

  useEffect(() => {
    if (!visivel) return;
    const inicio = performance.now();
    let raf = 0;
    const passo = (agora: number) => {
      const p = Math.min((agora - inicio) / duracao, 1);
      setValor((1 - Math.pow(1 - p, 3)) * ate);
      if (p < 1) raf = requestAnimationFrame(passo);
      else setValor(ate);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [visivel, ate, duracao]);

  return (
    <span ref={ref} className={className}>
      {prefixo}
      {valor.toLocaleString('pt-BR', { minimumFractionDigits: decimais, maximumFractionDigits: decimais })}
      {sufixo}
    </span>
  );
};

/* ── título com letras entrando uma a uma ────────────────────────────── */
const LetraALetra = ({ texto, atraso = 0, passo = 60, className }: { texto: string; atraso?: number; passo?: number; className?: string }) => (
  <span className={className} aria-label={texto}>
    {texto.split('').map((c, i) => (
      <span key={i} className="nl-letra" style={{ animationDelay: `${atraso + i * passo}ms` }} aria-hidden>
        {c === ' ' ? ' ' : c}
      </span>
    ))}
  </span>
);

/* ── contagem regressiva até 2027 ────────────────────────────────────── */
const ContagemAnoNovo = () => {
  const [agora, setAgora] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const falta = Math.max(0, ANO_NOVO.getTime() - agora);
  if (falta === 0) {
    return <p className="font-heading font-black text-2xl" style={{ color: DOURADO }}>Feliz 2027!</p>;
  }
  const partes = [
    { v: Math.floor(falta / 86_400_000), r: 'dias' },
    { v: Math.floor(falta / 3_600_000) % 24, r: 'horas' },
    { v: Math.floor(falta / 60_000) % 60, r: 'min' },
    { v: Math.floor(falta / 1000) % 60, r: 'seg' },
  ];
  return (
    <div className="flex gap-2 sm:gap-3">
      {partes.map((p) => (
        <div key={p.r} className="min-w-[3.6rem] sm:min-w-[4.4rem] rounded-xl border px-2 py-2.5 text-center" style={{ borderColor: `${DOURADO}55`, background: 'rgba(233,185,91,.07)' }}>
          <p className="font-heading font-black text-2xl sm:text-3xl tabular-nums leading-none" style={{ color: CREME }}>
            {String(p.v).padStart(2, '0')}
          </p>
          <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-semibold mt-1.5" style={{ color: `${DOURADO}cc` }}>{p.r}</p>
        </div>
      ))}
    </div>
  );
};

/* ── cabeçalho de seção ──────────────────────────────────────────────── */
const Cabecalho = ({
  kicker, titulo, destaque, lead, icone: Icone, arvore = true,
}: { kicker: string; titulo: string; destaque?: string; lead?: ReactNode; icone?: React.ElementType; arvore?: boolean }) => (
  <AnimatedSection variant="fade-up">
    {/* varal de luzes ao longo da página, acima de cada seção */}
    <VaralDeLuzes voltas={3} porVolta={6} altura={34} className="mb-4 opacity-95" />
    <div className={cn('relative', arvore && 'sm:pr-28')}>
      {arvore && <ArvoreDeNatal tamanho={84} className="hidden sm:block absolute right-0 bottom-0" />}
      <div className="flex items-center gap-3 mb-3">
        {Icone && <Icone className="h-4 w-4 shrink-0" style={{ color: DOURADO }} />}
        <span className="text-[11px] uppercase tracking-[0.3em] font-bold" style={{ color: DOURADO }}>{kicker}</span>
        <span className="h-px flex-1 max-w-[140px]" style={{ background: `${DOURADO}77` }} />
      </div>
      <h2 className="font-heading font-black text-4xl sm:text-5xl leading-[0.98] tracking-tight" style={{ color: CREME }}>
        {titulo}
        {destaque && <> <span className="italic" style={{ color: VERMELHO_VIVO }}>{destaque}</span></>}
      </h2>
      {lead && <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed" style={{ color: 'rgba(246,235,221,.78)' }}>{lead}</p>}
    </div>
  </AnimatedSection>
);

/* ── cartão da edição ────────────────────────────────────────────────── */
type Tom = 'noite' | 'claro' | 'vermelho' | 'pinheiro' | 'creme';
const Papel = ({ children, className, tom = 'noite' }: { children: ReactNode; className?: string; tom?: Tom }) => {
  const fundos: Record<Tom, string> = {
    noite: CARTAO, claro: CARTAO_CLARO, vermelho: VERMELHO, pinheiro: PINHEIRO, creme: CREME,
  };
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border p-6 sm:p-8 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.95)]',
        tom === 'creme' ? 'text-[#2a1218] border-transparent' : 'text-white border-white/10',
        className,
      )}
      style={{ background: fundos[tom] }}
    >
      <div className="relative">{children}</div>
    </div>
  );
};

const Numero = ({ valor, rotulo, className, destaque }: { valor: ReactNode; rotulo: ReactNode; className?: string; destaque?: boolean }) => (
  <div className={cn('rounded-xl border p-4', className)} style={{ borderColor: destaque ? `${DOURADO}66` : 'rgba(255,255,255,.1)', background: destaque ? 'rgba(233,185,91,.08)' : 'rgba(255,255,255,.04)' }}>
    <p className="font-heading font-black text-3xl sm:text-4xl leading-none tabular-nums" style={{ color: destaque ? DOURADO : CREME }}>{valor}</p>
    <p className="text-xs sm:text-sm text-white/70 mt-2 leading-snug">{rotulo}</p>
  </div>
);

const Fonte = ({ children }: { children: ReactNode }) => (
  <p className="text-[11px] leading-relaxed text-white/45 mt-4">{children}</p>
);

const ListaNumerada = ({ itens, numerada = true }: { itens: ReactNode[]; numerada?: boolean }) => (
  <ul className="divide-y divide-white/10">
    {itens.map((item, i) => (
      <li key={i} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
        {numerada ? (
          <span className="font-heading font-black text-lg tabular-nums shrink-0 w-8" style={{ color: DOURADO }}>{String(i + 1).padStart(2, '0')}</span>
        ) : (
          <Star className="h-4 w-4 mt-1 shrink-0" style={{ color: DOURADO }} fill={DOURADO} />
        )}
        <span className="text-sm sm:text-base text-white/85 leading-relaxed">{item}</span>
      </li>
    ))}
  </ul>
);

/* ── pizza simples em conic-gradient ─────────────────────────────────── */
const Pizza = ({ fatias, tamanho = 180 }: { fatias: { valor: number; cor: string }[]; tamanho?: number }) => {
  const total = fatias.reduce((s, f) => s + f.valor, 0);
  let acc = 0;
  const partes = fatias.map((f) => {
    const ini = (acc / total) * 360;
    acc += f.valor;
    const fim = (acc / total) * 360;
    return `${f.cor} ${ini}deg ${fim}deg`;
  });
  return (
    <div
      className="rounded-full shrink-0 ring-4"
      style={{ width: tamanho, height: tamanho, background: `conic-gradient(${partes.join(', ')})`, ['--tw-ring-color' as string]: CARTAO }}
      aria-hidden
    />
  );
};

const Legenda = ({ cor, children }: { cor: string; children: ReactNode }) => (
  <p className="flex items-start gap-2 text-sm text-white/85 leading-snug">
    <span className="mt-1 h-3 w-3 shrink-0 rounded-sm" style={{ background: cor }} />
    <span>{children}</span>
  </p>
);

/* ── tabelas por safra ───────────────────────────────────────────────── */
const COR_SAFRA: Record<string, string> = {
  'Antes de 2023': '#F6EBDD',
  '2023': VERMELHO_VIVO,
  '2024': DOURADO,
  '2025': '#9b3550',
  '2026': PINHEIRO_CLARO,
};

const TabelaSafra = ({ cabecalho, linhas, total }: {
  cabecalho: string[];
  linhas: { safra: string; studios: number; valores: string[] }[];
  total?: string[];
}) => (
  <div className="overflow-x-auto -mx-2 px-2">
    <table className="w-full min-w-[560px] text-sm">
      <thead>
        <tr className="text-[10px] uppercase tracking-[0.16em] text-white/55">
          <th className="text-left font-semibold pb-3">Safra</th>
          {cabecalho.map((c) => <th key={c} className="text-right font-semibold pb-3 pl-3">{c}</th>)}
        </tr>
      </thead>
      <tbody>
        {linhas.map((l) => (
          <tr key={l.safra} className="border-t border-white/10">
            <td className="py-2.5">
              <span className="flex items-center gap-2 font-semibold text-white">
                <span className="h-2.5 w-2.5 rounded-sm shrink-0" style={{ background: COR_SAFRA[l.safra] }} />
                {l.safra}
              </span>
              <span className="text-[11px] text-white/50 ml-[18px]">{l.studios} studios</span>
            </td>
            {l.valores.map((v, i) => <td key={i} className="py-2.5 pl-3 text-right tabular-nums text-white/85">{v}</td>)}
          </tr>
        ))}
        {total && (
          <tr className="border-t-2" style={{ borderColor: `${DOURADO}88` }}>
            <td className="py-2.5 font-bold" style={{ color: DOURADO }}>Total</td>
            {total.map((v, i) => <td key={i} className="py-2.5 pl-3 text-right tabular-nums font-bold" style={{ color: DOURADO }}>{v}</td>)}
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

const BlocoSafra = ({ titulo, resumo, legendaPizza, pizza, tabela }: {
  titulo: ReactNode; resumo: ReactNode; legendaPizza: string; pizza: number[]; tabela: ReactNode;
}) => {
  const safras = Object.keys(COR_SAFRA);
  return (
    <Papel>
      <p className="font-heading font-black text-2xl" style={{ color: CREME }}>{titulo}</p>
      <p className="text-sm sm:text-base text-white/75 mt-2 leading-relaxed max-w-3xl">{resumo}</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[200px_1fr] lg:items-center">
        <div className="flex flex-col items-center gap-3">
          <Pizza fatias={pizza.map((v, i) => ({ valor: v, cor: COR_SAFRA[safras[i]] }))} />
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/55 text-center">{legendaPizza}</p>
        </div>
        {tabela}
      </div>
    </Papel>
  );
};

/* ── foto com moldura ────────────────────────────────────────────────── */
const Foto = ({ src, alt, legenda, className, imgClassName }: { src: string; alt: string; legenda?: string; className?: string; imgClassName?: string }) => (
  <figure className={cn('m-0', className)}>
    <img src={src} alt={alt} loading="lazy" className={cn('w-full rounded-xl ring-1 ring-white/10 object-cover', imgClassName)} />
    {legenda && <figcaption className="text-[11px] uppercase tracking-[0.18em] text-white/55 mt-2">{legenda}</figcaption>}
  </figure>
);

/* ══════════════════════════════════════════════════════════════════════
   CAPA — masthead, capa de fim de ano, carta e sumário
   ══════════════════════════════════════════════════════════════════════ */
const Capa = ({ irPara }: { irPara: (t: TabKey) => void }) => (
  <>
    <AnimatedSection variant="fade-in">
      <div>
        <div className="flex items-end justify-between gap-4 pb-3">
          <div className="flex items-center gap-3">
            <img src={logoPure} alt="Pure Pilates" className="h-7 sm:h-9 object-contain brightness-0 invert" />
            <div className="leading-none">
              <p className="font-heading font-black text-xl sm:text-3xl tracking-tighter" style={{ color: CREME }}>
                TIMELINE<span style={{ color: VERMELHO_VIVO }}>.</span>
              </p>
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-white/55 font-semibold mt-1">Pure Pilates</p>
            </div>
          </div>
          <div className="relative text-right leading-tight shrink-0">
            <Gorro tamanho={34} className="absolute -top-6 -right-3" style={{ transform: 'rotate(18deg) scaleX(-1)' }} />
            <p className="font-heading font-black text-lg sm:text-2xl leading-none" style={{ color: DOURADO }}>Nº 12</p>
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-white/55 font-semibold mt-1">Dezembro 2026</p>
          </div>
        </div>
        <div className="border-t-2 pt-[3px]" style={{ borderColor: `${DOURADO}cc` }}>
          <div className="border-t" style={{ borderColor: `${DOURADO}44` }} />
        </div>
        <p className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-semibold text-white/60">
          Edição especial de fim de ano · Updates de Marketing
        </p>
      </div>
    </AnimatedSection>

    {/* ═══ CAPA ═══ */}
    <AnimatedSection variant="fade-in" delay={80}>
      <div
        className="relative overflow-hidden rounded-2xl ring-1"
        style={{
          ['--tw-ring-color' as string]: `${DOURADO}33`,
          background: `radial-gradient(80% 60% at 75% 10%, ${VERMELHO}66 0%, transparent 60%), radial-gradient(60% 50% at 0% 100%, ${PINHEIRO}88 0%, transparent 70%), ${CARTAO}`,
        }}
      >
        <VaralDeLuzes voltas={4} porVolta={7} altura={60} />

        {/* estrela que balança no canto */}
        <div className="nl-balanco absolute right-6 sm:right-12 top-0 flex flex-col items-center" aria-hidden>
          <span className="block w-px h-14 sm:h-20" style={{ background: `${DOURADO}88` }} />
          <Star className="nl-brilho h-8 w-8 sm:h-10 sm:w-10" style={{ color: DOURADO }} fill={DOURADO} />
        </div>

        <div className="relative px-6 sm:px-10 lg:px-12 pb-12 sm:pb-16 pt-4">
          <p className="text-[11px] uppercase tracking-[0.35em] font-bold" style={{ color: DOURADO }}>Especial de fim de ano</p>

          <h1 className="font-heading font-black leading-[0.86] tracking-tight mt-4" style={{ color: CREME }}>
            <span className="block text-[3.4rem] sm:text-[6.5rem] lg:text-[8rem]">
              <LetraALetra texto="Timeline" />
            </span>
            <span className="block italic text-[2.6rem] sm:text-[4.8rem] lg:text-[6rem]" style={{ color: VERMELHO_VIVO }}>
              <LetraALetra texto="Marketing" atraso={420} />
            </span>
          </h1>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end md:pr-32">
            <div>
              <p className="text-base sm:text-lg leading-relaxed max-w-lg" style={{ color: 'rgba(246,235,221,.85)' }}>
                Resultados de novembro e da Black Sem Dor, a prévia de dezembro até o dia 17 e o que vem aí para 2027.
              </p>
              <button
                type="button"
                onClick={() => irPara('vemai')}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold mt-6 transition-transform hover:scale-[1.03]"
                style={{ background: DOURADO, color: '#2a1218' }}
              >
                <Gift className="h-4 w-4" />
                Ver o que vem aí em 2027
              </button>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] font-bold text-white/60 mb-3">Faltam para 2027</p>
              <ContagemAnoNovo />
            </div>
          </div>
        </div>
        <ArvoreDeNatal tamanho={120} className="hidden md:block absolute right-10 bottom-8" />
      </div>
    </AnimatedSection>

    {/* ═══ CARTA AO FRANQUEADO ═══ */}
    <AnimatedSection variant="fade-up" delay={120}>
      <ComGorro>
      <Papel tom="creme" className="sm:p-12">
        <div className="flex items-center gap-3">
          <Gift className="h-5 w-5" style={{ color: VERMELHO }} />
          <p className="text-[11px] uppercase tracking-[0.3em] font-bold" style={{ color: VERMELHO }}>Carta ao franqueado</p>
        </div>
        <p className="font-heading font-black text-3xl sm:text-4xl leading-tight mt-4">
          Chegamos à última edição de 2026.
        </p>
        <div className="mt-5 space-y-4 text-base sm:text-[17px] leading-relaxed max-w-3xl" style={{ color: '#3a1c24' }}>
          <p>Antes de olhar para frente, queremos fazer uma pausa e dizer: <strong>obrigado.</strong></p>
          <p>
            Obrigado a cada franqueado, gestor, instrutor e time de estúdio que esteve com a gente em cada edição da Timeline.
            Foram meses de resultados compartilhados, aprendizados trocados e novidades lançadas juntos, da estreia de Segredos
            de Pilar à preparação para a Black Friday. Cada página que construímos este ano só fez sentido porque, do outro lado,
            havia uma rede disposta a ler, testar, ajustar e crescer.
          </p>
          <p>
            2026 foi um ano de expansão, de amadurecimento e de muito trabalho bem feito. Pensamos em fazer uma retrospectiva,
            mas aqui no Hub já temos um histórico que permite mergulhar no que foi feito e planejar com olhar diferente nossos
            próximos passos. E é com esse mesmo espírito que entramos em 2027.
          </p>
        </div>

        <p className="font-heading font-black text-2xl sm:text-3xl leading-tight mt-8" style={{ color: VERMELHO }}>
          2027: o ano de mostrar quem somos com mais consistência
        </p>
        <div className="mt-4 space-y-4 text-base sm:text-[17px] leading-relaxed max-w-3xl" style={{ color: '#3a1c24' }}>
          <p>
            No próximo ano, o Marketing da Pure Pilates vai acelerar forte na expansão e na presença da marca. Vamos estar em
            mais lugares, falar com mais pessoas e ocupar com ainda mais força o espaço que o Pilates conquistou no Brasil.
          </p>
          <p className="font-heading font-bold text-lg sm:text-xl" style={{ color: '#2a1218' }}>
            Mas a nossa maior aposta não está só em alcance. Está em histórias reais.
          </p>
          <p>
            Por trás de cada estúdio existem alunos que voltaram a se movimentar sem dor, que encontraram tempo para si mesmos,
            que ganharam confiança, disposição e qualidade de vida. Existem instrutores que transformam rotinas e equipes que
            fazem cada aula valer a pena. São esses personagens que vamos colocar no centro da nossa comunicação, porque são eles
            que revelam, melhor do que qualquer campanha, como a Pure Pilates se tornou a melhor hora do dia para milhares de
            vidas em todo o Brasil.
          </p>
          <p>
            E essas histórias nascem nos estúdios de vocês. <strong>Fiquem atentos: em breve vamos convidar a rede a nos ajudar
            a encontrá-las.</strong>
          </p>
          <p>Desejamos a todos um fim de ano leve, um recesso merecido e um Janeiro cheio de energia para recomeçar.</p>
        </div>

        <div className="mt-8 border-t pt-6" style={{ borderColor: 'rgba(193,32,48,.25)' }}>
          <p className="font-heading font-black text-xl sm:text-2xl">Obrigado por mais um ano juntos. Que venha 2027!</p>
          <p className="font-heading italic text-lg mt-2" style={{ color: VERMELHO }}>Enjoy it!</p>
        </div>
      </Papel>
      </ComGorro>
    </AnimatedSection>

    {/* ═══ BRANDFORMANCE: 2026 → 2027 ═══ */}
    <section className="space-y-8">
      <Cabecalho
        kicker="01 · De 2026 para 2027"
        arvore={false}
        icone={Sparkles}
        titulo="2026, IA first e performance. 2027"
        destaque="constrói a marca"
        lead={<><strong className="text-white">O Marketing segue no modelo de brandformance e passa a reforçar a presença da marca</strong>, já que nos dois últimos anos organizamos dados e entregas de performance.</>}
      />
      <div className="grid gap-4 md:grid-cols-3">
        <AnimatedSection variant="fade-up" delay={0}>
          <Papel className="h-full">
            <p className="text-[11px] uppercase tracking-[0.22em] font-bold" style={{ color: DOURADO }}>Em 2026</p>
            <p className="font-heading font-black text-xl mt-2" style={{ color: CREME }}>Estruturamos a performance</p>
            <p className="text-sm text-white/75 leading-relaxed mt-3">
              R$ 2,32 mi em mídia paga e 54.225 leads de aula experimental de janeiro a outubro, com 4.549 matrículas na rede.
              A conversão virou prioridade e o Pure Pass é o plano com foco de vendas.
            </p>
          </Papel>
        </AnimatedSection>
        <AnimatedSection variant="fade-up" delay={100}>
          <Papel tom="creme" className="h-full">
            <p className="text-[11px] uppercase tracking-[0.22em] font-bold" style={{ color: VERMELHO }}>Updates</p>
            <p className="font-heading font-black text-xl mt-2">A última edição de 2026</p>
            <p className="text-sm leading-relaxed mt-3 opacity-80">
              Novembro e a Black Sem Dor (304 novos members no Pure Pass, o melhor mês do ano), a prévia de dezembro,
              o que funcionou nas redes, a Academy dentro do App e o último Aulão de instrutores do ano.
            </p>
          </Papel>
        </AnimatedSection>
        <AnimatedSection variant="fade-up" delay={200}>
          <Papel tom="vermelho" className="h-full">
            <p className="text-[11px] uppercase tracking-[0.22em] font-bold text-white/85">Em 2027</p>
            <p className="font-heading font-black text-xl mt-2">Mais espaço para a marca</p>
            <p className="text-sm text-white/90 leading-relaxed mt-3">
              A performance continua convertendo e a marca ganha mais espaço: exercícios e conteúdo orgânico nas redes, creators e PR.
            </p>
          </Papel>
        </AnimatedSection>
      </div>
    </section>

    {/* ═══ SUMÁRIO ═══ */}
    <AnimatedSection variant="fade-up">
      <Papel tom="claro">
        <p className="text-[11px] uppercase tracking-[0.3em] font-bold mb-4" style={{ color: DOURADO }}>Nesta edição</p>
        <div className="divide-y divide-white/10">
          {SUMARIO.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => irPara(s.key)}
              className="group flex w-full items-baseline gap-4 py-3.5 text-left"
            >
              <span className="font-heading font-black tabular-nums" style={{ color: DOURADO }}>{String(i + 2).padStart(2, '0')}</span>
              <span className="flex-1">
                <span className="block font-heading font-bold text-lg text-white group-hover:underline underline-offset-4">{s.titulo}</span>
                <span className="block text-sm text-white/65 mt-0.5">{s.desc}</span>
              </span>
              <ChevronRight className="h-4 w-4 text-white/40 group-hover:text-white transition-colors" />
            </button>
          ))}
        </div>
      </Papel>
    </AnimatedSection>
  </>
);

/* ══════════════════════════════════════════════════════════════════════
   RESULTADOS DE NOVEMBRO
   ══════════════════════════════════════════════════════════════════════ */
const PURE_PASS = [
  { m: 'jan', base: 570, novos: 83 },
  { m: 'fev', base: 536, novos: 54 },
  { m: 'mar', base: 532, novos: 67 },
  { m: 'abr', base: 688, novos: 199, destaque: true },
  { m: 'mai', base: 848, novos: 209, destaque: true },
  { m: 'jun', base: 819, novos: 50 },
  { m: 'jul', base: 710, novos: 42 },
  { m: 'ago', base: 655, novos: 86 },
  { m: 'set', base: 650, novos: 60 },
  { m: 'out', base: 632, novos: 56 },
  { m: 'nov', base: 869, novos: 304, destaque: true },
  { m: 'dez*', base: 828, novos: 47 },
];

const GraficoPurePass = () => {
  const { ref, visivel } = useNaTela<HTMLDivElement>(0.2);
  const max = 900;
  return (
    <div ref={ref}>
      <div className="flex flex-wrap gap-x-5 gap-y-1 mb-4 text-xs text-white/75">
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: CREME }} />Members com Pure Pass no mês</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: DOURADO }} />Novos members no mês</span>
      </div>
      <div className="overflow-x-auto -mx-2 px-2">
        <div className="grid min-w-[620px] grid-cols-12 gap-1.5 items-end">
          {PURE_PASS.map((p, i) => (
            <div
              key={p.m}
              className="flex flex-col items-center rounded-lg pt-2 pb-1.5"
              style={p.destaque ? { background: 'rgba(224,41,59,.14)', boxShadow: `inset 0 0 0 1.5px ${VERMELHO_VIVO}` } : undefined}
            >
              <div className="flex h-44 items-end gap-[3px]">
                <div
                  className="w-3.5 sm:w-4 rounded-t-sm transition-[height] duration-1000 ease-out"
                  style={{ height: visivel ? `${(p.base / max) * 100}%` : '0%', background: p.destaque ? VERMELHO_VIVO : CREME, transitionDelay: `${i * 60}ms` }}
                />
                <div
                  className="w-3.5 sm:w-4 rounded-t-sm transition-[height] duration-1000 ease-out"
                  style={{ height: visivel ? `${(p.novos / max) * 100}%` : '0%', background: DOURADO, transitionDelay: `${i * 60 + 120}ms` }}
                />
              </div>
              <p className={cn('text-[11px] mt-1.5 uppercase', p.destaque ? 'font-black' : 'text-white/60')} style={p.destaque ? { color: VERMELHO_VIVO } : undefined}>{p.m}</p>
              <p className={cn('text-xs tabular-nums', p.destaque ? 'font-black text-white' : 'text-white/80')}>{p.base}</p>
              <p className={cn('text-[11px] tabular-nums', p.destaque ? 'font-black' : '')} style={{ color: DOURADO }}>{p.novos}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-white/60 mt-3 leading-relaxed">
        Abr e mai: campanha de mães, com foco em Pure Club e Pure Pass. A base saiu de 532 members em março para 848 em maio.
        * dezembro parcial, até 17/12.
      </p>
    </div>
  );
};

const Resultados = () => (
  <>
    {/* novembro na rede */}
    <section className="space-y-8">
      <Cabecalho
        kicker="02 · Resultados · Novembro na rede"
        icone={TrendingUp}
        titulo="Novembro na"
        destaque="rede"
        lead={<><strong className="text-white">Resposta curta:</strong> a experimental passou a ser cobrada em parte dos studios: menos volume, mais qualidade.</>}
      />
      <div className="grid gap-4 lg:grid-cols-[1fr_1.05fr]">
        <div className="grid gap-3">
          <AnimatedSection variant="fade-right">
            <Numero
              valor={<Contador ate={4470} />}
              rotulo={<><strong className="text-white">experimentais geradas na rede</strong> (outubro: 7.770). Queda de 42,5% já prevista pelo modelo de aprendizado das campanhas de venda (aula experimental e Pure Pass).</>}
            />
          </AnimatedSection>
          <AnimatedSection variant="fade-right" delay={100}>
            <Numero destaque valor={<Contador ate={3408} />} rotulo={<><strong className="text-white">compareceram: 76,2%</strong> (outubro: 74,5%)</>} />
          </AnimatedSection>
          <AnimatedSection variant="fade-right" delay={200}>
            <Numero valor={<Contador ate={622} />} rotulo={<><strong className="text-white">matrículas: 18,3% de quem compareceu</strong> (outubro: 16,6%)</>} />
          </AnimatedSection>
        </div>
        <AnimatedSection variant="fade-left">
          <Papel className="h-full">
            <p className="text-[11px] uppercase tracking-[0.22em] font-bold" style={{ color: DOURADO }}>Plano das matrículas de novembro</p>
            <div className="mt-5 flex flex-col sm:flex-row items-center gap-6">
              <Pizza fatias={[
                { valor: 72.5, cor: CREME },
                { valor: 19.1, cor: DOURADO },
                { valor: 6.9, cor: VERMELHO_VIVO },
                { valor: 1.5, cor: PINHEIRO_CLARO },
              ]} />
              <div className="space-y-2.5">
                <Legenda cor={CREME}><b className="font-black">72,5%</b> Recorrente por aparelho</Legenda>
                <Legenda cor={DOURADO}><b className="font-black">19,1%</b> Pure Pass</Legenda>
                <Legenda cor={VERMELHO_VIVO}><b className="font-black">6,9%</b> Anual</Legenda>
                <Legenda cor={PINHEIRO_CLARO}><b className="font-black">1,5%</b> Mensal, semestral e quadrimestral</Legenda>
              </div>
            </div>
          </Papel>
        </AnimatedSection>
      </div>
      <Fonte>
        Fonte: PureSystem, 510 studios com dado em novembro. Experimentais = rede (mídia + balcão). Matrícula em até 30 dias.
        Planos diretos e Pure Pass, sem agregadores. Base do gráfico: primeiro plano contratado.
      </Fonte>
    </section>

    {/* Black Sem Dor */}
    <section className="space-y-8">
      <Cabecalho
        kicker="03 · purepilates.com.br/comece"
        icone={Gift}
        titulo="Black Sem Dor: da página à"
        destaque="matrícula"
        lead={<><strong className="text-white">Poucas unidades cobram a aula experimental, mas, com isso,</strong> reduzimos o volume de agendamentos — e quem chega comparece mais e matricula mais.</>}
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <Numero destaque valor={<Contador ate={121900} />} rotulo="sessões abriram a página /comece" />
        <Numero destaque valor={<Contador ate={57343} />} rotulo="chegaram a uma página de studio" />
        <Numero destaque valor={<Contador ate={303} />} rotulo="compras concluídas na /comece" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          {
            titulo: 'Studios com experimental paga (200)', tom: 'vermelho' as Tom,
            linhas: [
              ['sessões na página do studio', '21.627'],
              ['members agendaram pelo site (2,0%)', '440'],
              ['experimentais agendadas', '902'],
              ['compareceram (84,4%)', '761'],
              ['matrículas (25,2% de quem compareceu)', '192'],
            ],
          },
          {
            titulo: 'Studios sem cobrança (313)', tom: 'claro' as Tom,
            linhas: [
              ['sessões na página do studio', '36.384'],
              ['members agendaram pelo site (5,0%)', '1.823'],
              ['experimentais agendadas', '3.562'],
              ['compareceram (74,2%)', '2.643'],
              ['matrículas (16,2% de quem compareceu)', '429'],
            ],
          },
        ].map((c, i) => (
          <AnimatedSection key={c.titulo} variant={i ? 'fade-left' : 'fade-right'}>
            <Papel tom={c.tom} className="h-full">
              <p className="font-heading font-black text-lg">{c.titulo}</p>
              <div className="mt-4 divide-y divide-white/15">
                {c.linhas.map(([r, v]) => (
                  <p key={r} className="flex items-baseline justify-between gap-4 py-2 text-sm">
                    <span className="text-white/85">{r}</span>
                    <b className="font-heading font-black text-lg tabular-nums">{v}</b>
                  </p>
                ))}
              </div>
            </Papel>
          </AnimatedSection>
        ))}
      </div>
      <AnimatedSection variant="scale-up">
        <Papel tom="creme">
          <p className="text-base sm:text-lg">
            Por 1.000 visitas à página do studio: <b className="font-black" style={{ color: VERMELHO }}>8,9 matrículas</b> (paga) e{' '}
            <b className="font-black" style={{ color: VERMELHO }}>11,8</b> (sem cobrança).
          </p>
        </Papel>
      </AnimatedSection>
      <Fonte>
        Fonte: PureSystem, novembro. Sessões: página /comece. Experimentais, comparecimento e matrícula: todas as origens (mídia + balcão).
        Classificação atual dos studios.
      </Fonte>
    </section>

    {/* studios por safra */}
    <section className="space-y-6">
      <Cabecalho
        kicker="04 e 05 · Studios por safra"
        icone={Users}
        titulo="Quem cobra e quem não cobra a"
        destaque="experimental"
      />
      <AnimatedSection variant="fade-up">
        <BlocoSafra
          titulo="Studios que cobram a experimental"
          resumo="200 studios cobram a aula experimental, 39% da rede ativa. Em novembro, 25,2% de quem compareceu virou matrícula (sem cobrança: 16,2%)."
          legendaPizza="Os 200 studios que cobram, por safra"
          pizza={[27, 11, 18.5, 16.5, 27]}
          tabela={
            <TabelaSafra
              cabecalho={['% dos studios', 'Adesão na safra', 'Ocupação', 'Members ativos', 'Conversão']}
              linhas={[
                { safra: 'Antes de 2023', studios: 54, valores: ['27%', '33,8%', '75,0%', '50', '30,4%'] },
                { safra: '2023', studios: 22, valores: ['11%', '37,9%', '73,6%', '39', '29,1%'] },
                { safra: '2024', studios: 37, valores: ['18,5%', '45,1%', '81,0%', '29', '26,5%'] },
                { safra: '2025', studios: 33, valores: ['16,5%', '42,9%', '69,8%', '30', '20,6%'] },
                { safra: '2026', studios: 54, valores: ['27%', '39,7%', '61,5%', '12', '22,4%'] },
              ]}
            />
          }
        />
      </AnimatedSection>
      <AnimatedSection variant="fade-up">
        <BlocoSafra
          titulo="Studios sem cobrança na experimental"
          resumo="313 studios mantêm a experimental sem cobrança, 61% da rede ativa. Em novembro, 16,2% de quem compareceu virou matrícula (com cobrança: 25,2%)."
          legendaPizza="Os 313 studios sem cobrança, por safra"
          pizza={[33.9, 11.5, 14.4, 14.1, 26.2]}
          tabela={
            <TabelaSafra
              cabecalho={['% dos studios', 'Sem cobrança na safra', 'Ocupação', 'Members ativos', 'Conversão']}
              linhas={[
                { safra: 'Antes de 2023', studios: 106, valores: ['33,9%', '66,3%', '77,6%', '56', '17,8%'] },
                { safra: '2023', studios: 36, valores: ['11,5%', '62,1%', '80,2%', '50', '18,8%'] },
                { safra: '2024', studios: 45, valores: ['14,4%', '54,9%', '79,5%', '42', '19,7%'] },
                { safra: '2025', studios: 44, valores: ['14,1%', '57,1%', '71,7%', '26', '14,1%'] },
                { safra: '2026', studios: 82, valores: ['26,2%', '60,3%', '52,3%', '13', '13,4%'] },
              ]}
            />
          }
        />
      </AnimatedSection>
      <Fonte>
        Fonte: PureSystem, novembro de 2026. Safra = ano de criação do studio no sistema. Classificação atual. Ocupação e members ativos:
        média simples entre os studios de cada safra. Conversão: matrículas em até 30 dias sobre quem compareceu. Adesão = % da safra que cobra.
      </Fonte>
    </section>

    {/* Pure Pass */}
    <section className="space-y-8">
      <Cabecalho
        kicker="06 · Pure Pass em 2026, com Black Friday"
        icone={Star}
        titulo="Pure Pass em"
        destaque="2026"
        lead="A base chegou a 869 members em novembro, 52% acima de janeiro, puxada pela Black Sem Dor."
      />
      <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
        <AnimatedSection variant="fade-up">
          <Papel><GraficoPurePass /></Papel>
        </AnimatedSection>
        <div className="grid gap-3 content-start">
          <Numero valor={<Contador ate={869} />} rotulo={<strong className="text-white">members em novembro</strong>} />
          <ComGorro lado="direita"><Numero destaque valor={<Contador ate={304} />} rotulo={<strong className="text-white">novos members, o maior mês do ano</strong>} /></ComGorro>
        </div>
      </div>
      <Fonte>Fonte: PureSystem. Members com Pure Pass vigente no mês (planos diretos, sem agregadores). Novos = primeiro Pure Pass do member.</Fonte>
    </section>
  </>
);

/* ══════════════════════════════════════════════════════════════════════
   PRÉVIA DE DEZEMBRO
   ══════════════════════════════════════════════════════════════════════ */
const PreviaDezembro = () => (
  <>
    <section className="space-y-8">
      <Cabecalho
        kicker="07 · Prévia de dezembro · 1 a 17/12"
        icone={CalendarDays}
        titulo="Dezembro"
        destaque="até agora"
        lead="O volume segue no patamar de novembro e a conversão ainda amadurece. Quem cobra a experimental converte mais. O aprendizado da aula experimental já foi direcionado para a alta demanda de janeiro."
      />
      <AnimatedSection variant="scale-up">
        <ComGorro>
        <Papel tom="pinheiro">
          <p className="flex items-start gap-3 text-base sm:text-lg leading-relaxed">
            <Gift className="h-5 w-5 mt-1 shrink-0" style={{ color: DOURADO }} />
            <span>Após <strong>18 de dezembro</strong> as mídias online ficam pausadas, para remanejar esta verba para <strong>janeiro de 2027</strong>.</span>
          </p>
        </Papel>
        </ComGorro>
      </AnimatedSection>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Numero valor={<Contador ate={2781} />} rotulo={<><strong className="text-white">leads de experimental</strong> gerados no mês: 1.085 pelo site e bot, 1.696 pela equipe</>} />
        <Numero valor={<Contador ate={2172} />} rotulo={<><strong className="text-white">experimentais agendadas</strong> para aulas até 17/12</>} />
        <Numero valor={<Contador ate={80.4} decimais={1} sufixo="%" />} rotulo={<><strong className="text-white">compareceram</strong>: 1.746 pessoas (novembro: 76,2%)</>} />
        <Numero destaque valor={<Contador ate={11.9} decimais={1} sufixo="%" />} rotulo={<><strong className="text-white">viraram matrícula</strong>: 208 (novembro fechou em 18,3%)</>} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <AnimatedSection variant="fade-right">
          <Papel tom="vermelho" className="h-full">
            <p className="font-heading font-black text-lg">Studios que cobram</p>
            <p className="font-heading font-black text-5xl mt-2"><Contador ate={17.4} decimais={1} sufixo="%" /></p>
            <p className="text-sm text-white/90 mt-2">de conversão: 64 matrículas em 367 que compareceram (91,1% de comparecimento, 403 agendadas)</p>
          </Papel>
        </AnimatedSection>
        <AnimatedSection variant="fade-left">
          <Papel tom="claro" className="h-full">
            <p className="font-heading font-black text-lg">Studios sem cobrança</p>
            <p className="font-heading font-black text-5xl mt-2" style={{ color: DOURADO }}><Contador ate={10.4} decimais={1} sufixo="%" /></p>
            <p className="text-sm text-white/85 mt-2">de conversão: 144 matrículas em 1.379 que compareceram (77,9% de comparecimento, 1.769 agendadas)</p>
          </Papel>
        </AnimatedSection>
      </div>
      <Fonte>
        Fonte: PureSystem, 1 a 17/12/2026. Leads = agendamentos de experimental criados no mês. Agendadas = aulas com data de 1 a 17/12.
        Matrícula em até 30 dias: dezembro ainda amadurece. Classificação atual dos studios.
      </Fonte>
    </section>

    <section className="space-y-6">
      <Cabecalho kicker="08 e 09 · Dezembro por safra" icone={Users} titulo="Dezembro nos studios, por" destaque="safra" />
      <AnimatedSection variant="fade-up">
        <BlocoSafra
          titulo="Studios que cobram"
          resumo="403 experimentais agendadas, 91,1% de comparecimento e 17,4% de conversão até agora."
          legendaPizza="Experimentais agendadas por safra"
          pizza={[96, 34, 58, 85, 130]}
          tabela={
            <TabelaSafra
              cabecalho={['Agendadas', '% total', 'Compareceram', 'Compar. %', 'Matrículas', 'Conv. %']}
              linhas={[
                { safra: 'Antes de 2023', studios: 54, valores: ['96', '23,8%', '85', '88,5%', '16', '18,8%'] },
                { safra: '2023', studios: 22, valores: ['34', '8,4%', '31', '91,2%', '4', '12,9%'] },
                { safra: '2024', studios: 37, valores: ['58', '14,4%', '54', '93,1%', '10', '18,5%'] },
                { safra: '2025', studios: 33, valores: ['85', '21,1%', '80', '94,1%', '14', '17,5%'] },
                { safra: '2026', studios: 54, valores: ['130', '32,3%', '117', '90,0%', '20', '17,1%'] },
              ]}
              total={['403', '100%', '367', '91,1%', '64', '17,4%']}
            />
          }
        />
      </AnimatedSection>
      <AnimatedSection variant="fade-up">
        <BlocoSafra
          titulo="Studios sem cobrança"
          resumo="1.769 experimentais agendadas, 77,9% de comparecimento e 10,4% de conversão até agora."
          legendaPizza="Experimentais agendadas por safra"
          pizza={[452, 209, 255, 287, 566]}
          tabela={
            <TabelaSafra
              cabecalho={['Agendadas', '% total', 'Compareceram', 'Compar. %', 'Matrículas', 'Conv. %']}
              linhas={[
                { safra: 'Antes de 2023', studios: 106, valores: ['452', '25,6%', '346', '76,5%', '38', '11,0%'] },
                { safra: '2023', studios: 36, valores: ['209', '11,8%', '170', '81,3%', '23', '13,5%'] },
                { safra: '2024', studios: 45, valores: ['255', '14,4%', '203', '79,6%', '26', '12,8%'] },
                { safra: '2025', studios: 44, valores: ['287', '16,2%', '211', '73,5%', '18', '8,5%'] },
                { safra: '2026', studios: 82, valores: ['566', '32,0%', '449', '79,3%', '39', '8,7%'] },
              ]}
              total={['1.769', '100%', '1.379', '78,0%', '144', '10,4%']}
            />
          }
        />
      </AnimatedSection>
      <Fonte>
        Fonte: PureSystem, 1 a 17/12/2026. Safra = ano de criação do studio no sistema. Agendadas = experimentais com aula em dezembro.
        Matrícula em até 30 dias sobre quem compareceu: dezembro ainda amadurece.
      </Fonte>
    </section>
  </>
);

/* ══════════════════════════════════════════════════════════════════════
   REDES SOCIAIS
   ══════════════════════════════════════════════════════════════════════ */
const TOP3 = [
  { post: 'DgssiMxJVgr', titulo: 'Collab com @alexandrebaia e @purepilates.franchising', desc: 'A matéria que saiu na GQ Saúde.' },
  { post: 'DgiF1mwhSTq', titulo: 'Collab com @estheremcena7 e @bypurestore', desc: 'A Pure Store com a Esther.' },
  { post: 'DghyGichgxr', titulo: 'Trend Love', desc: 'A trend do momento, no jeito da Pure.' },
];

const OPORTUNIDADE = [
  { post: 'Dgk33wrh8Mw', titulo: 'Meme as BB' },
  { post: 'Dgf1A3rhEAD', titulo: 'Retrospectiva Spotify' },
  { post: 'DgvHV68yRyE', titulo: 'Aniversário do Joseph' },
];

const EmbedInstagram = ({ post, titulo, altura = 560 }: { post: string; titulo: string; altura?: number }) => (
  <div className="relative w-full max-w-[360px] mx-auto overflow-hidden rounded-xl bg-white ring-1 ring-white/10" style={{ height: altura }}>
    <iframe
      src={igEmbed(post)}
      title={titulo}
      className="absolute inset-0 h-full w-full"
      style={{ border: 0 }}
      loading="lazy"
      scrolling="no"
      allowFullScreen
    />
  </div>
);

const Social = () => (
  <>
    <section className="space-y-8">
      <Cabecalho
        kicker="Redes sociais · Instagram"
        icone={Instagram}
        titulo="O que mais funcionou no"
        destaque="Instagram"
      />
      <AnimatedSection variant="scale-up">
        <ComGorro lado="direita">
        <Papel tom="vermelho">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <p className="font-heading font-black text-6xl sm:text-7xl leading-none">+<Contador ate={2892} /></p>
            <p className="text-lg sm:text-xl font-semibold text-white/95 flex-1">novos seguidores no perfil da Pure</p>
            <ArvoreDeNatal tamanho={80} className="hidden sm:block" />
          </div>
        </Papel>
        </ComGorro>
      </AnimatedSection>

      <div>
        <p className="text-[11px] uppercase tracking-[0.3em] font-bold mb-4" style={{ color: DOURADO }}>Top 3 posts</p>
        <div className="grid gap-6 lg:grid-cols-3">
          {TOP3.map((t, i) => (
            <AnimatedSection key={t.post} variant="fade-up" delay={i * 100}>
              <div className="space-y-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-heading font-black text-3xl" style={{ color: DOURADO }}>{i + 1}</span>
                  <div>
                    <p className="font-heading font-bold text-white leading-snug">{t.titulo}</p>
                    <p className="text-sm text-white/65">{t.desc}</p>
                  </div>
                </div>
                <EmbedInstagram post={t.post} titulo={t.titulo} />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-[0.3em] font-bold mb-4" style={{ color: DOURADO }}>Outros posts de oportunidade</p>
        <div className="grid gap-6 lg:grid-cols-3">
          {OPORTUNIDADE.map((o, i) => (
            <AnimatedSection key={o.post} variant="fade-up" delay={i * 100}>
              <div className="space-y-3">
                <p className="font-heading font-bold text-white">{o.titulo}</p>
                <EmbedInstagram post={o.post} titulo={o.titulo} altura={500} />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="space-y-8">
      <Cabecalho
        kicker="Redes sociais · Instagram · Black Sem Dor"
        icone={Gift}
        titulo="Black Sem Dor: 8"
        destaque="publicações"
        lead={<><strong className="text-white">Resposta curta:</strong> a campanha somou 55,6 mil visualizações e 861 interações líquidas em oito posts.</>}
      />
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <Numero valor={<Contador ate={55600} />} rotulo="visualizações" />
        <Numero destaque valor={<Contador ate={861} />} rotulo="interações líquidas" />
        <Numero valor={<Contador ate={462} />} rotulo="curtidas e reações" />
        <Numero valor={<Contador ate={55} />} rotulo="comentários" />
        <Numero valor={<Contador ate={186} />} rotulo="compartilhamentos" />
        <Numero valor={<Contador ate={35} />} rotulo="salvamentos" />
        <Numero valor={<Contador ate={26} />} rotulo="seguidores" />
      </div>
      <Fonte>Fonte: Instagram Insights, as 8 publicações da campanha Black Sem Dor.</Fonte>
    </section>

    <section className="space-y-8">
      <Cabecalho
        kicker="Redes sociais · TikTok · 4/11 a 1/12"
        icone={Music2}
        titulo="Exercício é o que"
        destaque="engaja no TikTok"
      />
      <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <Numero destaque valor="3,6x" rotulo="mais visualizações nos vídeos de exercício do que nos vídeos de venda" />
          <p className="text-sm sm:text-base text-white/80 leading-relaxed">
            A análise dos últimos 28 dias mostrou que tutoriais e exercícios são o nosso melhor formato.
            “3 detalhes no reformer” (1.493 views) e “Vértebra por vértebra” (1.334) lideram o perfil.
          </p>
          <Papel tom="pinheiro" className="p-5 sm:p-6">
            <p className="text-sm sm:text-base"><strong>Próximo passo:</strong> série de exercícios 3 a 4 vezes por semana e o formato “3 detalhes” em todos os aparelhos.</p>
          </Papel>
        </div>
        <AnimatedSection variant="fade-left">
          <Papel className="h-full">
            <p className="text-[11px] uppercase tracking-[0.22em] font-bold" style={{ color: DOURADO }}>Média de visualizações por vídeo</p>
            <BarrasTikTok />
          </Papel>
        </AnimatedSection>
      </div>
      <Fonte>Fonte: TikTok Analytics, 4 nov a 1 dez 2026.</Fonte>
    </section>
  </>
);

const BarrasTikTok = () => {
  const { ref, visivel } = useNaTela<HTMLDivElement>(0.3);
  const barras = [
    { v: 873, r: 'Exercícios e tutoriais', cor: VERMELHO_VIVO },
    { v: 241, r: 'Anúncios e venda', cor: DOURADO },
    { v: 237, r: 'Vídeos falados', cor: DOURADO },
  ];
  return (
    <div ref={ref} className="mt-6 grid grid-cols-3 gap-4 items-end">
      {barras.map((b, i) => (
        <div key={b.r} className="flex flex-col items-center">
          <p className="font-heading font-black text-2xl text-white tabular-nums">{b.v}</p>
          <div className="mt-2 flex h-56 w-full items-end justify-center">
            <div
              className="w-3/4 rounded-t-md transition-[height] duration-1000 ease-out"
              style={{ height: visivel ? `${(b.v / 900) * 100}%` : '0%', background: b.cor, transitionDelay: `${i * 150}ms` }}
            />
          </div>
          <p className="text-xs text-white/70 text-center mt-2 leading-snug">{b.r}</p>
        </div>
      ))}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════════
   ACADEMY
   ══════════════════════════════════════════════════════════════════════ */
const BlocoLista = ({ titulo, itens, tom = 'noite', selo }: { titulo: string; itens: [string, string][]; tom?: Tom; selo?: string }) => (
  <Papel tom={tom} className="h-full">
    <div className="flex items-center gap-3 flex-wrap">
      <p className="font-heading font-black text-xl" style={{ color: CREME }}>{titulo}</p>
      {selo && (
        <span className="rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.2em]" style={{ background: DOURADO, color: '#2a1218' }}>{selo}</span>
      )}
    </div>
    <div className="mt-4">
      <ListaNumerada numerada={false} itens={itens.map(([b, t]) => <><strong className="text-white">{b}:</strong> {t}</>)} />
    </div>
  </Papel>
);

const Academy = () => (
  <>
    <section className="space-y-8">
      <Cabecalho
        kicker="Resultados · Academy"
        icone={GraduationCap}
        titulo="Academy dentro do"
        destaque="App"
        lead="Formação online, Pilates Play, comunicação e o último Aulão de instrutores do ano."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <AnimatedSection variant="fade-up">
          <BlocoLista
            titulo="Formação online"
            itens={[
              ['Migração', 'transferência da operação da Hotmart para o App'],
              ['Jornada do aluno', 'estruturação do fluxo de compra, matrícula e acesso'],
              ['Conteúdo', 'organização dos módulos, videoaulas, apostilas e avaliações'],
              ['Estratégia comercial', 'planejamento de campanhas, divulgação e conversão'],
              ['Performance', 'acompanhamento de vendas, acessos e evolução dos alunos'],
            ]}
          />
        </AnimatedSection>
        <AnimatedSection variant="fade-up" delay={100}>
          <BlocoLista
            titulo="Pilates Play dentro do App"
            selo="Novidade"
            tom="pinheiro"
            itens={[
              ['Migração', 'retirada da hospedagem independente e centralização no App'],
              ['Experiência do usuário', 'simplificação da jornada de acesso aos conteúdos'],
              ['Organização', 'estruturação e disponibilização dos conteúdos dentro do aplicativo'],
              ['Comunicação', 'orientar os instrutores sobre a mudança e o novo caminho de acesso'],
              ['Engajamento', 'incentivar o consumo recorrente dos conteúdos e a atualização profissional'],
            ]}
          />
        </AnimatedSection>
        <AnimatedSection variant="fade-up" delay={200}>
          <BlocoLista
            titulo="Comunicação Academy"
            tom="claro"
            itens={[
              ['Calendário editorial', 'planejamento mensal de comunicações e temas estratégicos'],
              ['Popups', 'divulgação de cursos, eventos, conteúdos e novidades na plataforma'],
              ['Push notifications', 'mensagens de relacionamento, incentivo e atualização pelo App'],
              ['Engajamento', 'estimular participação nos Aulões, consumo do Pilates Play e desenvolvimento profissional'],
              ['Identidade e linguagem', 'manter comunicação visual padronizada, tom próximo, acolhedor e objetivo'],
            ]}
          />
        </AnimatedSection>
      </div>
    </section>

    <section className="space-y-8">
      <Cabecalho kicker="Confira o que rolou" icone={Sparkles} titulo="Último Aulão de instrutores do" destaque="ano" />
      <div className="grid gap-4 md:grid-cols-3">
        <ComGorro>
        <Papel tom="claro" className="h-full">
          <p className="text-[11px] uppercase tracking-[0.22em] font-bold" style={{ color: DOURADO }}>Formato</p>
          <p className="font-heading font-black text-3xl mt-2 text-white">2 períodos</p>
          <p className="text-sm text-white/75 mt-1">Manhã e tarde.</p>
        </Papel>
        </ComGorro>
        <Papel tom="creme">
          <p className="text-[11px] uppercase tracking-[0.22em] font-bold" style={{ color: VERMELHO }}>Repertórios</p>
          <p className="text-sm leading-relaxed mt-2">Exercícios do básico ao avançado e como explorá-los durante a aula.</p>
        </Papel>
        <Papel tom="vermelho">
          <p className="text-[11px] uppercase tracking-[0.22em] font-bold text-white/85">Edição especial</p>
          <p className="text-sm leading-relaxed mt-2">Presente para os participantes: par de meia antiderrapante.</p>
        </Papel>
      </div>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-5">
        <Foto src={aulaoConviteManha} alt="Convite do Aulão de instrutores, edição manhã" imgClassName="aspect-[4/5]" />
        <Foto src={aulaoConviteTarde} alt="Convite do Aulão de instrutores, edição tarde" imgClassName="aspect-[4/5]" />
        <Foto src={aulao2711} alt="Aulão de 27/11" imgClassName="aspect-[4/5]" />
        <Foto src={aulaoInstrutoras} alt="Instrutoras durante o Aulão" imgClassName="aspect-[4/5]" />
        <Foto src={aulaoGrupo} alt="Foto do grupo no Aulão" imgClassName="aspect-[4/5]" className="col-span-2 md:col-span-1" />
      </div>
    </section>
  </>
);

/* ══════════════════════════════════════════════════════════════════════
   VEM AÍ 2027
   ══════════════════════════════════════════════════════════════════════ */
const VemAi = () => (
  <>
    <AnimatedSection variant="scale-up">
      <div
        className="relative overflow-hidden rounded-2xl px-6 sm:px-10 py-12 sm:py-16 text-center"
        style={{ background: `radial-gradient(70% 80% at 50% 0%, ${VERMELHO}aa 0%, transparent 70%), ${CARTAO}` }}
      >
        <ArvoreDeNatal tamanho={110} className="hidden sm:block absolute left-6 bottom-4" />
        <ArvoreDeNatal tamanho={90} className="hidden sm:block absolute right-8 bottom-4" />
        <p className="text-[11px] uppercase tracking-[0.35em] font-bold" style={{ color: DOURADO }}>Planejamento 2027</p>
        <p className="relative inline-block font-heading font-black italic text-6xl sm:text-8xl mt-3" style={{ color: CREME }}>
          <Gorro tamanho={64} className="absolute -top-7 -left-6" style={{ transform: 'rotate(-22deg)' }} />
          Vem aí
        </p>
        <p className="text-base sm:text-lg text-white/80 mt-4 max-w-xl mx-auto">O que o Marketing entrega a partir de janeiro e ao longo de 2027.</p>
      </div>
    </AnimatedSection>

    {/* janeiro */}
    <section className="space-y-8">
      <Cabecalho kicker="Vem aí · Janeiro · Campanha SAC" icone={CalendarDays} titulo="Janeiro, o nosso" destaque="melhor mês" />
      <AnimatedSection variant="fade-up">
        <Papel>
          <ListaNumerada itens={[
            'Campanha SAC com início em 4 de janeiro',
            'Meta: superar experimentais e melhorar a conversão geral da rede, com mais de 1.075 matrículas',
            'Mídia paga estruturada para o pico de busca, trazendo lead novo',
            'Campanha de reajuste: e-mails, redes e canais oficiais reativam a base',
            'Verba de dezembro em awareness, para sustentar a reputação no mês',
          ]} />
        </Papel>
      </AnimatedSection>
    </section>

    <section className="space-y-6">
      <Cabecalho
        kicker="Vem aí · Janeiro · Campanha SAC"
        icone={Clapperboard}
        titulo="Janeiro"
        destaque="sem dor"
        lead={<><strong className="text-white">Início em 4 de janeiro.</strong> Campanha SAC com filme e peças para as redes.</>}
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Foto src={janeiroVisual} alt="Visual da campanha Janeiro sem Dor" legenda="Visual da campanha" imgClassName="aspect-video" />
        <Foto src={janeiroFilme} alt="Frame do filme da campanha Janeiro sem Dor" legenda="Frame do filme" imgClassName="aspect-video" />
      </div>
    </section>

    <section className="space-y-6">
      <Cabecalho
        kicker="Vem aí · Janeiro · Campanha de reajuste"
        icone={CalendarDays}
        titulo="Campanha de"
        destaque="reajuste"
        lead="Disparos de e-mail, ativações nas redes e canais oficiais reativam a base. Preço atual até 31/01; nova tabela a partir de 01/02."
      />
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <Foto src={reajuste1} alt="Post 1 da campanha de reajuste: 2027 começa com Pilates e com o preço de 2026" />
        <Foto src={reajuste2} alt="Post 2 da campanha de reajuste: tem coisa que não dá pra deixar pra fevereiro" />
        <Foto src={reajuste3} alt="Post 3 da campanha de reajuste: amiga, avisa o grupo, janeiro é o último mês com o preço atual" />
        <Foto src={reajuste4} alt="Post 4 da campanha de reajuste: o preço vai mudar, a melhor hora do seu dia não" />
      </div>
    </section>

    <section className="space-y-6">
      <Cabecalho kicker="Vem aí · Janeiro · Awareness" icone={Star} titulo="Pure com" destaque="Reynaldo Gianecchini" />
      <div className="grid gap-6 md:grid-cols-[minmax(0,360px)_1fr] items-start">
        <AnimatedSection variant="fade-right">
          <img
            src={fotoGianecchini}
            alt="Reynaldo Gianecchini na campanha de awareness da Pure Pilates"
            loading="lazy"
            className="w-full rounded-2xl object-cover aspect-[4/5]"
            style={{ boxShadow: `12px 12px 0 ${VERMELHO}` }}
          />
        </AnimatedSection>
        <div className="space-y-3">
          <Papel className="p-5 sm:p-6">
            <p className="font-heading font-black text-lg" style={{ color: CREME }}>Filme 1 · Um tempo para mim</p>
            <p className="text-sm text-white/80 mt-1">“Eu resolvi me dar um mimo.” Corpo e mente em equilíbrio, na rotina dele.</p>
          </Papel>
          <Papel tom="vermelho" className="p-5 sm:p-6">
            <p className="font-heading font-black text-lg">Filme 2a · Ofício e cuidado</p>
            <p className="text-sm text-white/90 mt-1">“Tem segredos que a gente não precisa guardar.” O cuidado com o corpo como parte do trabalho.</p>
          </Papel>
          <Papel tom="creme" className="p-5 sm:p-6">
            <p className="font-heading font-black text-lg">Filme 2b · Versão preto e branco</p>
            <p className="text-sm mt-1 opacity-80">Mesmo roteiro do filme 2, em preto e branco, para variação de feed.</p>
          </Papel>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed pt-2">
            <strong className="text-white">De janeiro a junho</strong>, no perfil da Pure e no dele, para{' '}
            <strong style={{ color: DOURADO }}>5,7 milhões</strong> de seguidores: a frente de awareness, com rosto e voz.
          </p>
        </div>
      </div>
    </section>

    {/* 2027 */}
    <section className="space-y-8">
      <Cabecalho
        kicker="Vem aí · O ano"
        icone={Rocket}
        titulo="Vem aí"
        destaque="2027"
        lead="O brandformance continua: performance que converte, marca que sustenta."
      />
      <AnimatedSection variant="fade-up">
        <Papel>
          <ListaNumerada itens={[
            'Conversão antes de campanha no 1º trimestre',
            'Pure Pass como plano principal, experimental como porta de entrada',
            'Mais presença da marca: orgânico, creators e PR',
            'Novos negócios: Pure Store',
            'Pure Connect: organização dos creators e construção da rede de afiliados',
            'Pure Monitor: acompanhamento 360 da marca e das menções nas redes sociais, imprensa e concorrentes',
            'Hub como a principal plataforma de comunicação interna',
            'Pure Novela: modelo em teste, construído para “furar a bolha” da marca com assuntos que engajam diversos públicos e apresentam o pilates em segundo plano',
          ]} />
        </Papel>
      </AnimatedSection>
    </section>

    <div className="grid gap-4 lg:grid-cols-2">
      <section className="space-y-6">
        <Cabecalho kicker="Vem aí" icone={GraduationCap} titulo="Academy e" destaque="Play" />
        <Papel tom="pinheiro" className="h-full">
          <ListaNumerada itens={[
            'Grade de cursos 2027',
            'Cursos para professores dentro do App, com a formação online migrada da Hotmart',
            'Pilates Play para reciclar professores e manter o member ativo entre as aulas',
          ]} />
        </Papel>
      </section>
      <section className="space-y-6">
        <Cabecalho kicker="Vem aí" icone={ShoppingBag} titulo="Pure" destaque="Store" />
        <Papel tom="claro" className="h-full">
          <p className="text-sm text-white/80 mb-4">A marca que as pessoas vestem, com lançamento mensal e coleções planejadas.</p>
          <ListaNumerada itens={[
            <><strong className="text-white">Uma meia por mês:</strong> uma meia temática por mês, alinhada às datas espelho.</>,
            <><strong className="text-white">Coleções:</strong> planejadas com um semestre de antecedência.</>,
            <><strong className="text-white">Onde comprar:</strong> site, gift card e loja no App.</>,
          ]} />
        </Papel>
      </section>
    </div>

    {/* fecho */}
    <AnimatedSection variant="scale-up">
      <div
        className="relative overflow-hidden rounded-2xl text-center"
        style={{ background: `radial-gradient(60% 70% at 50% 100%, ${PINHEIRO} 0%, transparent 75%), ${VERMELHO}` }}
      >
        <VaralDeLuzes voltas={3} porVolta={8} altura={48} />
        <div className="px-6 sm:px-12 pb-12 sm:pb-16 pt-2">
          <p className="text-[11px] uppercase tracking-[0.35em] font-bold text-white/85">Pure Pilates · Diretoria de Marketing</p>
          <p className="font-heading font-black text-4xl sm:text-6xl leading-[0.95] mt-4 text-white">
            A melhor hora <span className="italic" style={{ color: '#FFE1A6' }}>do dia</span>
          </p>
          <p className="text-base sm:text-lg text-white/95 mt-5 max-w-2xl mx-auto leading-relaxed">
            Em 2027, a Pure continua convertendo bem e passa a ser escolhida por mais gente. Obrigada.
          </p>
          <p className="font-heading font-black text-2xl sm:text-3xl mt-8" style={{ color: '#FFE1A6' }}>Boas festas e um feliz 2027!</p>
        </div>
        <Floresta />
      </div>
    </AnimatedSection>
  </>
);

/* ══════════════════════════════════════════════════════════════════════
   PÁGINA
   ══════════════════════════════════════════════════════════════════════ */
const MonthLanding_2026_12 = () => {
  const [abaAtiva, setAbaAtiva] = useState<TabKey>('capa');
  const abasRef = useRef<HTMLDivElement>(null);
  const [podeEsquerda, setPodeEsquerda] = useState(false);
  const [podeDireita, setPodeDireita] = useState(false);

  const medirAbas = () => {
    const el = abasRef.current;
    if (!el) return;
    setPodeEsquerda(el.scrollLeft > 8);
    setPodeDireita(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    medirAbas();
    const el = abasRef.current;
    el?.addEventListener('scroll', medirAbas, { passive: true });
    window.addEventListener('resize', medirAbas);
    return () => {
      el?.removeEventListener('scroll', medirAbas);
      window.removeEventListener('resize', medirAbas);
    };
  }, []);

  const rolar = (dir: 'left' | 'right') => {
    abasRef.current?.scrollBy({ left: dir === 'left' ? -220 : 220, behavior: 'smooth' });
  };

  const irPara = (t: TabKey) => {
    setAbaAtiva(t);
    abasRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSecao = () => {
    switch (abaAtiva) {
      case 'capa': return <Capa irPara={irPara} />;
      case 'resultados': return <Resultados />;
      case 'dezembro': return <PreviaDezembro />;
      case 'social': return <Social />;
      case 'academy': return <Academy />;
      case 'vemai': return <VemAi />;
    }
  };

  const indice = tabs.findIndex((t) => t.key === abaAtiva);
  const proxima = tabs[indice + 1];

  return (
    <div className="relative -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden" style={{ background: NOITE }}>
      <style>{estilosNatal}</style>
      <Neve />

      {/* luzes de Natal no topo de todas as abas */}
      <VaralDeLuzes voltas={6} porVolta={7} altura={50} className="relative z-10" />

      <div className="relative z-10 mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8 pb-6 sm:pb-10 pt-2">
        {/* abas */}
        <div className="relative">
          <div ref={abasRef} className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setAbaAtiva(tab.key)}
                className={cn(
                  'whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all border shrink-0',
                  abaAtiva === tab.key
                    ? 'text-white border-transparent shadow-sm'
                    : 'bg-white/[0.06] text-white/75 border-white/15 hover:bg-white/[0.14] hover:text-white',
                )}
                style={abaAtiva === tab.key ? { background: VERMELHO, boxShadow: `0 0 18px ${VERMELHO_VIVO}66` } : undefined}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className={cn(
              'pointer-events-none absolute left-0 top-0 bottom-2 w-16 flex items-center transition-opacity duration-200',
              podeEsquerda ? 'opacity-100' : 'opacity-0',
            )}
            style={{ background: `linear-gradient(90deg, ${NOITE}, ${NOITE}d9, transparent)` }}
          >
            <button
              type="button"
              onClick={() => rolar('left')}
              aria-label="Ver abas anteriores"
              className="pointer-events-auto rounded-full bg-white/10 text-white shadow-md border border-white/15 p-1.5 hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>

          <div
            className={cn(
              'pointer-events-none absolute right-0 top-0 bottom-2 w-16 flex items-center justify-end transition-opacity duration-200',
              podeDireita ? 'opacity-100' : 'opacity-0',
            )}
            style={{ background: `linear-gradient(270deg, ${NOITE}, ${NOITE}d9, transparent)` }}
          >
            <button
              type="button"
              onClick={() => rolar('right')}
              aria-label="Ver mais abas"
              className="pointer-events-auto rounded-full text-white shadow-md p-1.5 transition-colors animate-pulse"
              style={{ background: VERMELHO, animationDuration: '2.5s' }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div key={abaAtiva} className="space-y-16">{renderSecao()}</div>

        {proxima && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => irPara(proxima.key)}
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold transition-colors hover:bg-white/10"
              style={{ borderColor: `${DOURADO}88`, color: DOURADO }}
            >
              Próxima: {proxima.label.replace('★ ', '')} <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* e luzes também no pé de cada aba */}
      <VaralDeLuzes voltas={6} porVolta={7} altura={40} className="relative z-10 rotate-180" />
    </div>
  );
};

export default MonthLanding_2026_12;
