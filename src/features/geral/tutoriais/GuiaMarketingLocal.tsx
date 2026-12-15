import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import { cn } from '@/lib/utils';
import { ArrowRight, ChevronLeft, ChevronRight, Presentation } from 'lucide-react';

// Marketing local, em Guias e Tutoriais: uma página com um botão para cada
// apresentação. Cada apresentação abre com os slides originais, um por vez:
// - em imagem (slide-01.jpg…), quando veio de Google Slides/PDF;
// - ou como deck HTML (deck.html), quando veio de um artifact do Claude: o HTML
//   original roda num iframe, com vídeos e links funcionando.

type Apresentacao = {
  slug: string;
  titulo: string;
  descricao: string;
  /** Pasta em public/ com slide-01.jpg, slide-02.jpg… */
  pasta: string;
  total: number;
  /** Slides que são vídeo (número do slide → arquivo .mp4 na mesma pasta). */
  videos?: Record<number, string>;
  /** Deck HTML (pasta/deck.html, que aceita #n), com miniaturas em pasta/miniaturas/. */
  deck?: boolean;
};

/** Imagem do slide i (0 = primeiro): a miniatura, no caso de deck HTML. */
const imagemDoSlide = (a: Apresentacao, i: number) =>
  `${a.pasta}/${a.deck ? 'miniaturas/' : ''}slide-${String(i + 1).padStart(2, '0')}.jpg`;

export const APRESENTACOES: Apresentacao[] = [
  {
    slug: 'globo',
    titulo: 'Pacotes Globo · Rise',
    descricao: 'TV Globo, Globoplay, g1 e telas no bairro: formatos, estimativas por praça e como contratar.',
    pasta: '/guias/marketing-local/globo',
    total: 22,
    videos: { 8: 'slide-08.mp4' },
  },
  {
    slug: 'updates-novembro',
    titulo: 'Updates de novembro · Marketing',
    descricao:
      'Overview 2027, campanha de janeiro com Reynaldo Gianecchini, marketing inaugural e mídia local com negociação global, com os vídeos.',
    pasta: '/guias/marketing-local/updates-novembro',
    total: 36,
    deck: true,
  },
];

const Voltar = ({ to, children }: { to: string; children: string }) => (
  <Link to={to} className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-primary">
    <ChevronLeft className="h-4 w-4" />
    {children}
  </Link>
);

/** /guia-marketing-local — os botões das apresentações. */
const GuiaMarketingLocal = () => (
  <MainLayout>
    <div className="mx-auto max-w-5xl">
      <Voltar to="/tutoriais">Guias e Tutoriais</Voltar>
      <div className="mb-8 mt-4">
        <div className="mb-2 flex items-center gap-3">
          <div className="h-0.5 w-8 rounded-full bg-primary" />
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Guias e Tutoriais</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Marketing local</h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">Apresentações para planejar a mídia local da sua unidade.</p>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {APRESENTACOES.map((a) => (
          <Link
            key={a.slug}
            to={`/guia-marketing-local/${a.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
          >
            <img src={imagemDoSlide(a, 0)} alt="" className="aspect-video w-full object-cover" loading="lazy" />
            <div className="p-5">
              <p className="flex items-center gap-1.5 text-base font-semibold text-foreground">
                <Presentation className="h-4 w-4 text-primary" />
                {a.titulo}
                <ArrowRight className="h-4 w-4 -translate-x-1 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </p>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">{a.descricao}</p>
              <p className="mt-2 text-xs font-semibold text-muted-foreground">{a.total} slides</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </MainLayout>
);

/** /guia-marketing-local/:slug — os slides originais, um por vez. */
export const ApresentacaoMarketingLocal = ({ slug }: { slug: string }) => {
  const a = APRESENTACOES.find((x) => x.slug === slug);
  const [atual, setAtual] = useState(0);
  const total = a?.total ?? 0;
  const ir = useCallback((n: number) => setAtual(Math.max(0, Math.min(total - 1, n))), [total]);
  const frame = useRef<HTMLIFrameElement>(null);

  // Deck HTML: o Hub manda o slide pelo #n; o deck avisa quando muda por dentro
  // (setas com o foco no slide).
  const sincronizaDeck = useCallback(() => {
    const w = frame.current?.contentWindow;
    if (!w) return;
    try {
      if (w.location.hash !== `#${atual + 1}`) w.location.hash = String(atual + 1);
    } catch {
      /* deck fora da mesma origem: ignora */
    }
  }, [atual]);

  useEffect(() => {
    if (a?.deck) sincronizaDeck();
  }, [a?.deck, sincronizaDeck]);

  useEffect(() => {
    if (!a?.deck) return;
    const ouvir = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      const d = e.data as { deck?: string; n?: number } | null;
      if (d?.deck === 'slide' && typeof d.n === 'number') setAtual(d.n - 1);
    };
    window.addEventListener('message', ouvir);
    return () => window.removeEventListener('message', ouvir);
  }, [a?.deck]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') ir(atual + 1);
      if (e.key === 'ArrowLeft') ir(atual - 1);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [atual, ir]);

  if (!a) return null;
  const src = (i: number) => imagemDoSlide(a, i);

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl">
        <Voltar to="/guia-marketing-local">Marketing local</Voltar>
        <h1 className="mt-3 text-xl font-bold text-foreground sm:text-2xl">{a.titulo}</h1>

        {/* slide atual */}
        <div className="relative mt-4 overflow-hidden rounded-2xl border border-border/60 bg-black shadow-lg">
          {a.deck ? (
            // deck HTML original: vídeos com player e links clicáveis
            <iframe
              ref={frame}
              src={`${a.pasta}/deck.html#1`}
              onLoad={sincronizaDeck}
              title={a.titulo}
              allow="autoplay; fullscreen"
              className="block aspect-video w-full border-0 bg-black"
            />
          ) : a.videos?.[atual + 1] ? (
            // slide que é vídeo: toca sozinho, sem som, em loop; os controles ligam o som
            <video
              key={atual}
              src={`${a.pasta}/${a.videos[atual + 1]}`}
              poster={src(atual)}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="block aspect-video w-full bg-black object-contain"
            />
          ) : (
            <img src={src(atual)} alt={`${a.titulo}, slide ${atual + 1} de ${total}`} className="block aspect-video w-full object-contain" />
          )}
          <button
            type="button"
            onClick={() => ir(atual - 1)}
            disabled={atual === 0}
            aria-label="Slide anterior"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/70 disabled:opacity-0"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => ir(atual + 1)}
            disabled={atual === total - 1}
            aria-label="Próximo slide"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/70 disabled:opacity-0"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">
            {atual + 1} / {total}
          </span>
        </div>

        {/* miniaturas */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => ir(i)}
              aria-label={`Ir para o slide ${i + 1}`}
              className={cn(
                'shrink-0 overflow-hidden rounded-md border-2 transition',
                i === atual ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100',
              )}
            >
              <img src={src(i)} alt="" loading="lazy" className="block h-[54px] w-24 object-cover" />
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/autorizar-midia-local"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90"
          >
            Pedir mídia local
            <ArrowRight className="h-4 w-4" />
          </Link>
          <span className="text-sm text-muted-foreground">Use as setas do teclado para passar os slides.</span>
        </div>
      </div>
    </MainLayout>
  );
};

/** Rota /guia-marketing-local/:slug: apresentação desconhecida volta para os botões. */
export const ApresentacaoRota = () => {
  const { slug = '' } = useParams();
  if (!APRESENTACOES.some((a) => a.slug === slug)) return <Navigate to="/guia-marketing-local" replace />;
  return <ApresentacaoMarketingLocal key={slug} slug={slug} />;
};

export default GuiaMarketingLocal;
