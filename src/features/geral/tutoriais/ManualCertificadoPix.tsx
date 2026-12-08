import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import { cn } from '@/lib/utils';
import { ArrowUp, Check, ChevronLeft } from 'lucide-react';

// Manual das consultoras "Aula experimental e certificado PIX" (PureSystem,
// dezembro de 2026) — reconstruído em HTML nativo, como o manual do Comece: o
// texto do PDF sem alterações, quadros e tabelas refeitos aqui e as telas
// (public/guias/certificado-pix/) extraídas do PDF original.

const IMG = '/guias/certificado-pix';
const TINTA = 'text-[#231F20]';

// ── Peças de layout (as mesmas do manual do Comece) ────────────────────────

const Section = ({ id, children }: { id: string; children: ReactNode }) => (
  <section id={id} className="scroll-mt-6 border-t border-[#231F20]/10 px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
    {children}
  </section>
);

const SectionHeader = ({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) => (
  <header className="mb-8">
    <div className="flex items-start justify-between gap-4">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
      <a
        href="#sumario"
        className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#231F20]/50 transition-colors hover:text-primary"
      >
        <ArrowUp className="h-3.5 w-3.5" />
        Sumário
      </a>
    </div>
    <h2 className={cn('text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-[2rem]', TINTA)}>{title}</h2>
    <div className="mt-4 h-1 w-16 rounded-full bg-primary" />
    {children && <p className="mt-5 text-base leading-relaxed text-[#2b2b2b]">{children}</p>}
  </header>
);

const H3 = ({ children }: { children: ReactNode }) => <h3 className={cn('mb-3 mt-9 text-lg font-bold', TINTA)}>{children}</h3>;

const P = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn('mb-3 text-[15px] leading-relaxed text-[#2b2b2b]', className)}>{children}</p>
);

const TONS = {
  teal: 'border-teal-500 bg-teal-500/10',
  amber: 'border-amber-500 bg-amber-500/10',
  red: 'border-primary bg-[#F5F4F2]',
};
const TITULO_TONS = { teal: 'text-teal-700', amber: 'text-amber-700', red: 'text-primary' };

const Callout = ({ tom, titulo, children, className }: { tom: keyof typeof TONS; titulo?: string; children: ReactNode; className?: string }) => (
  <div className={cn('rounded-xl border-l-4 px-5 py-4', TONS[tom], className)}>
    {titulo && <p className={cn('mb-1 text-[11px] font-bold uppercase tracking-[0.2em]', TITULO_TONS[tom])}>{titulo}</p>}
    <div className="text-[14px] leading-relaxed text-[#2b2b2b]">{children}</div>
  </div>
);

/** Número vermelho em bolinha, o mesmo das marcações nas telas. */
const Numero = ({ n }: { n: number }) => (
  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-white">{n}</span>
);

/** Lista das marcações de uma tela: número, nome em negrito e explicação. */
const Marcacoes = ({ itens }: { itens: [string, ReactNode][] }) => (
  <ol className="space-y-3">
    {itens.map(([titulo, texto], i) => (
      <li key={titulo} className="flex gap-3">
        <Numero n={i + 1} />
        <p className="pt-1 text-[14px] leading-relaxed text-[#2b2b2b]">
          <strong className={TINTA}>{titulo}</strong> {texto}
        </p>
      </li>
    ))}
  </ol>
);

/** Tela do PureSystem. As largas rolam de lado no celular, em vez de encolher até ficar ilegível. */
const Tela = ({ src, alt, legenda, larga, className }: { src: string; alt: string; legenda: string; larga?: boolean; className?: string }) => (
  <figure className={cn('my-5', className)}>
    <div className="overflow-x-auto rounded-xl border border-[#231F20]/15 bg-white shadow-sm">
      <img src={`${IMG}/${src}.jpg`} alt={alt} loading="lazy" className={cn('block h-auto w-full', larga && 'min-w-[720px]')} />
    </div>
    <figcaption className="mt-2 text-center text-xs text-[#231F20]/60">{legenda}</figcaption>
  </figure>
);

const Caminho = ({ partes }: { partes: string[] }) => (
  <div className="my-4 flex flex-wrap items-center gap-2">
    {partes.map((p, i) => (
      <span key={p} className="flex items-center gap-2">
        {i > 0 && <span className="font-bold text-primary">›</span>}
        <span className={cn('rounded-full border border-[#231F20]/10 bg-[#F5F4F2] px-3.5 py-1.5 text-sm font-semibold', TINTA)}>{p}</span>
      </span>
    ))}
  </div>
);

const Tabela = ({ colunas, linhas }: { colunas: string[]; linhas: ReactNode[][] }) => (
  <div className="my-5 overflow-x-auto">
    <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
      <thead>
        <tr className="bg-[#231F20] text-white">
          {colunas.map((c) => (
            <th key={c} className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.15em]">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {linhas.map((linha, i) => (
          <tr key={i} className="border-b border-[#231F20]/10 align-top">
            {linha.map((celula, j) => (
              <td key={j} className="px-4 py-3 leading-relaxed text-[#2b2b2b]">
                {celula}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Cartão com faixa vermelha no topo e número, como os passos "Confira / Resolva / Teste". */
const CartaoPasso = ({ n, titulo, children }: { n: number; titulo: string; children: ReactNode }) => (
  <div className="overflow-hidden rounded-xl border border-[#231F20]/10 bg-white">
    <div className="h-1.5 bg-primary" />
    <div className="p-5">
      <Numero n={n} />
      <p className={cn('mt-3 font-bold', TINTA)}>{titulo}</p>
      <p className="mt-1 text-[14px] leading-relaxed text-[#2b2b2b]">{children}</p>
    </div>
  </div>
);

/** Os três quadros "Dica / Atenção / Depois de mexer". */
const Aviso = ({ rotulo, cor, titulo, children }: { rotulo: string; cor: string; titulo: string; children: ReactNode }) => (
  <div className="rounded-xl border border-[#231F20]/10 bg-white p-5">
    <p className={cn('text-[11px] font-bold uppercase tracking-[0.2em]', cor)}>{rotulo}</p>
    <p className={cn('mt-2 font-bold leading-snug', TINTA)}>{titulo}</p>
    <p className="mt-1.5 text-[14px] leading-relaxed text-[#2b2b2b]">{children}</p>
  </div>
);

// ── Sumário ────────────────────────────────────────────────────────────────

const PARTES = [
  { id: 'visao-geral', eyebrow: 'Visão geral', titulo: 'Quando a aula experimental aparece?' },
  { id: 'passo-1', eyebrow: 'Passo a passo · 1', titulo: 'Encontre a unidade na Rede' },
  { id: 'passo-2', eyebrow: 'Passo a passo · 2', titulo: 'Aba Brasil: o bloco Gerencia Net' },
  { id: 'passo-3', eyebrow: 'Passo a passo · 3', titulo: 'A janela do certificado PIX' },
  { id: 'passo-4', eyebrow: 'Passo a passo · 4', titulo: 'Copiar de outra unidade' },
  { id: 'faq', eyebrow: 'Dúvidas comuns', titulo: 'Perguntas frequentes e cuidados' },
];

const Sumario = () => (
  <section id="sumario" className="scroll-mt-6 px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
    <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-primary">Sumário</p>
    <ol className="grid gap-3 sm:grid-cols-2">
      {PARTES.map((p, i) => (
        <li key={p.id}>
          <a
            href={`#${p.id}`}
            className="group flex items-center gap-3 rounded-xl border border-[#231F20]/10 bg-[#F5F4F2] px-4 py-3 transition-colors hover:border-primary/40 hover:bg-white"
          >
            <span className="text-lg font-extrabold text-primary">{String(i + 1).padStart(2, '0')}</span>
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#231F20]/50">{p.eyebrow}</span>
              <span className={cn('block text-sm font-bold group-hover:text-primary', TINTA)}>{p.titulo}</span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  </section>
);

// ── Seções ─────────────────────────────────────────────────────────────────

const VisaoGeral = () => (
  <Section id="visao-geral">
    <SectionHeader eyebrow="Visão geral" title="Quando a aula experimental aparece?" />
    <P>
      Quando a pessoa abre a página <strong>/comece</strong> e escolhe uma unidade, o sistema mostra a <strong>aula experimental</strong> se a
      unidade estiver pronta. A unidade que dá a experimental <strong>de graça</strong> só precisa estar ativa e com agenda. A unidade que{' '}
      <strong>cobra</strong> a experimental (por PIX da Efí) precisa também do <strong>certificado PIX válido</strong>, da validação por WhatsApp
      ligada e do valor da aula definido. Sem o certificado, a unidade que cobra <strong>deixa de cobrar e a aula sai de graça</strong>.
    </P>

    <div className="mt-6 grid gap-4 md:grid-cols-3">
      <CartaoPasso n={1} titulo="Confira">
        A unidade está ativa, com agenda e endereço? Se ela cobra a experimental: Rede, unidade, aba Brasil, botão Certificado.
      </CartaoPasso>
      <CartaoPasso n={2} titulo="Resolva">
        Envie o certificado da unidade ou copie as credenciais de outra unidade do mesmo franqueado.
      </CartaoPasso>
      <CartaoPasso n={3} titulo="Teste">
        Abra a página Comece, escolha a unidade e veja se a aula experimental apareceu.
      </CartaoPasso>
    </div>

    <H3>Os 3 pré-requisitos</H3>
    <Tabela
      colunas={['Pré-requisito', 'Como saber que está certo', 'Onde ajustar']}
      linhas={[
        [
          <>
            <strong className={TINTA}>1. Unidade ativa e com agenda</strong> (todas)
          </>,
          'Status ativo, endereço preenchido e agenda cadastrada (individual ou em grupo).',
          'Cadastro da unidade (Rede)',
        ],
        [
          <>
            <strong className={TINTA}>2. Certificado PIX válido</strong> (só quem cobra)
          </>,
          <>
            Client Id e Client Secret preenchidos <strong>e</strong> certificado dentro da validade. Sem isso a unidade deixa de cobrar e a aula sai
            de graça.
          </>,
          <>
            Aba <strong>Brasil</strong>, bloco Gerencia Net
          </>,
        ],
        [
          <>
            <strong className={TINTA}>3. WhatsApp e valor</strong> (só quem cobra)
          </>,
          'A validação por WhatsApp da aula experimental ligada e o valor da experimental maior que zero. Sem isso a experimental some.',
          'Time de sistema',
        ],
      ]}
    />
    <Caminho partes={['Rede', 'franqueado', 'unidade', 'Alterar Unidade', 'aba Brasil']} />

    <div className="mt-6 space-y-4">
      <Callout tom="teal" titulo="Atalho para ver o que a pessoa vê">
        Abra a página Comece, escolha a unidade e olhe o texto abaixo do nome dela.{' '}
        <strong>"Nesta unidade, você começa por onde preferir."</strong> significa que a experimental e o Pure Pass estão disponíveis.{' '}
        <strong>"Veja como começar nesta unidade."</strong> significa que só uma das opções está liberada: ou a unidade não tem Pure Pass, ou a
        experimental está fora (unidade inativa ou sem agenda, ou unidade que cobra sem WhatsApp ou sem valor).
      </Callout>
      <Callout tom="amber" titulo="O Pure Pass não depende da Efí">
        O Pure Pass usa o gateway de cartão da unidade (Vindi ou Stripe). A experimental gratuita também não precisa da Efí: o certificado PIX só
        importa para a unidade que cobra.
      </Callout>
    </div>
  </Section>
);

const Passo1 = () => (
  <Section id="passo-1">
    <SectionHeader eyebrow="Passo a passo · 1" title="Encontre a unidade na Rede">
      Entre em <strong>Rede</strong>, na aba <strong>Franqueados</strong>. Marque o franqueado: as unidades dele aparecem na grade{' '}
      <strong>Unidades</strong>, logo abaixo. Selecione a unidade com problema e clique em <strong>Alterar Unidade</strong>, na barra de botões.
    </SectionHeader>
    <Tela
      src="rede"
      larga
      alt="Tela Rede do PureSystem com franqueado marcado, unidade selecionada e o botão Alterar Unidade"
      legenda="Rede: franqueado marcado, unidade selecionada e botão Alterar Unidade (nomes de exemplo)"
    />
    <Marcacoes
      itens={[
        [
          'Franqueado.',
          <>
            Marque a caixa do franqueado. Se não achar, use o filtro da coluna <strong>Nome</strong>.
          </>,
        ],
        ['Unidade.', 'Clique na linha da unidade que não mostra a experimental.'],
        ['Alterar Unidade.', 'Abre o cadastro da unidade.'],
      ]}
    />
    <Callout tom="teal" titulo="Quem pode fazer" className="mt-6">
      A tela <strong>Rede</strong> é da equipe da franqueadora. O próprio franqueado também consegue enviar o certificado, em{' '}
      <strong>Unidades</strong>, na janela <strong>Certificado PIX</strong>: se ele já tem o arquivo, pode resolver sozinho.
    </Callout>
  </Section>
);

const Passo2 = () => (
  <Section id="passo-2">
    <SectionHeader eyebrow="Passo a passo · 2" title="Aba Brasil: o bloco Gerencia Net">
      Na janela do cadastro da unidade, abra a aba <strong>Brasil</strong>. O bloco <strong>Gerencia Net</strong> (a Efí) é o que decide se a
      experimental aparece.
    </SectionHeader>
    <Tela
      src="aba-brasil"
      larga
      alt="Cadastro da unidade na aba Brasil, com Client Id, Client Secret e os botões Certificado e Copiar de outra unidade"
      legenda="Cadastro da unidade, aba Brasil (unidade de exemplo)"
    />
    <Marcacoes
      itens={[
        ['Aba Brasil.', 'Fica depois de Parâmetros Robô.'],
        [
          'Client Id e Client Secret.',
          <>
            Os dois precisam estar preenchidos. O Client Secret aparece escondido por segurança. Só isso <strong>não basta</strong>: sem certificado
            válido, a unidade que cobra deixa de cobrar.
          </>,
        ],
        ['Certificado.', 'Abre a janela do certificado PIX da unidade: mostra o certificado atual e permite enviar um novo.'],
        ['Copiar de outra unidade.', 'Copia as credenciais de outra unidade (por exemplo, sala 2 usando as contas da sala 1).'],
      ]}
    />
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      <Aviso rotulo="Dica" cor="text-teal-700" titulo="Comece pelo botão Certificado">
        Ele mostra na hora se a unidade tem certificado e até quando vale. É a conferência mais rápida.
      </Aviso>
      <Aviso rotulo="Atenção" cor="text-amber-700" titulo="Preencheu e não cobra?">
        Client Id e Secret preenchidos sem certificado válido continuam sem permitir a cobrança por PIX. Abra o Certificado para conferir.
      </Aviso>
      <Aviso rotulo="Depois de mexer" cor="text-primary" titulo="Clique em Confirmar">
        Se alterar o Client Id ou o Client Secret, confirme o cadastro da unidade. O certificado tem o próprio Confirmar.
      </Aviso>
    </div>
  </Section>
);

const Passo3 = () => (
  <Section id="passo-3">
    <SectionHeader eyebrow="Passo a passo · 3" title="A janela do certificado PIX">
      O botão <strong>Certificado</strong> abre a janela com o que a unidade tem hoje. À esquerda, uma unidade <strong>sem</strong> certificado
      (não consegue cobrar por PIX). À direita, uma unidade <strong>com</strong> certificado válido.
    </SectionHeader>
    <div className="grid gap-4 sm:grid-cols-2">
      <Tela
        src="certificado-sem"
        className="my-0"
        alt="Janela Certificado de uma unidade sem certificado PIX cadastrado"
        legenda="Sem certificado: a unidade não cobra por PIX"
      />
      <Tela
        src="certificado-com"
        className="my-0"
        alt="Janela Certificado de uma unidade com as datas de criação e de expiração do certificado"
        legenda="Com certificado válido: pronta"
      />
    </div>
    <div className="mt-6">
      <Marcacoes
        itens={[
          [
            'Certificado Atual.',
            <>
              Mostra "Nenhum certificado PIX cadastrado para esta unidade" ou as datas de <strong>criação</strong> e de <strong>expiração</strong>.
            </>,
          ],
          [
            'Procurar.',
            <>
              Escolha o arquivo <strong>.p12</strong> do certificado PIX da conta Efí da unidade.
            </>,
          ],
          [
            'Confirmar.',
            'Só fica ativo depois que o arquivo é escolhido. Ao confirmar, o sistema valida o certificado, obtém a chave PIX e cadastra o webhook sozinho.',
          ],
        ]}
      />
    </div>
    <H3>Certificado vencido: a aula sai de graça</H3>
    <P>
      O certificado tem prazo de validade. O sistema avisa a unidade quando faltam 30, 15, 7, 3 e 1 dia. Se o prazo passar sem renovação, a
      unidade que cobra <strong>deixa de cobrar e a aula experimental passa a ser oferecida de graça</strong>, sem nenhum erro na tela. Por isso o
      aviso de vencimento não pode ser ignorado.
    </P>
    <Callout tom="teal" titulo="Como saber se deu certo" className="mt-6">
      Depois de confirmar, a janela mostra as datas de criação e expiração no <strong>Certificado Atual</strong>. Em seguida, faça o teste na página
      Comece: a unidade que cobra mostra o agendamento com pagamento.
    </Callout>
  </Section>
);

const Passo4 = () => (
  <Section id="passo-4">
    <SectionHeader eyebrow="Passo a passo · 4" title="Copiar de outra unidade">
      Quando o franqueado tem mais de uma unidade e todas usam a <strong>mesma conta Efí</strong> (por exemplo, sala 1 e sala 2 do mesmo estúdio),
      não precisa enviar o arquivo de novo: copie da unidade que já está certa. O sistema copia direto no servidor.
    </SectionHeader>
    <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <Tela
        src="copiar-credenciais"
        className="my-0"
        alt="Janela Copiar credenciais com a unidade de origem e a opção Efí marcada"
        legenda="Janela Copiar credenciais (unidades de exemplo)"
      />
      <Marcacoes
        itens={[
          [
            'Unidade de origem.',
            <>
              Escolha a unidade que <strong>já tem</strong> certificado válido.
            </>,
          ],
          [
            'O que copiar.',
            <>
              Para a experimental, deixe só <strong>Efí</strong> marcada: ela leva o Client Id, o Client Secret e o certificado PIX.
            </>,
          ],
          ['Confirmar.', 'Copia e a unidade já passa a usar. Depois, confira o botão Certificado da unidade que recebeu.'],
        ]}
      />
    </div>
    <Callout tom="amber" titulo="Vindi e Stripe são exclusivos" className="mt-6">
      Marcar <strong>Vindi</strong> ou <strong>Stripe</strong> copia a integração de cartão e <strong>desativa a integração atual</strong> da unidade
      que recebe. Para resolver o PIX da experimental, deixe os dois desmarcados.
    </Callout>

    <H3>Checklist antes de dizer que resolveu</H3>
    <ul className="space-y-2">
      {[
        'A unidade está ativa, com endereço e agenda.',
        'Se cobra: Client Id e Client Secret preenchidos.',
        <>
          Se cobra: o botão Certificado mostra data de expiração <strong>no futuro</strong>.
        </>,
        'A página Comece, na unidade, mostra a aula experimental.',
      ].map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#2b2b2b]">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" strokeWidth={3} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </Section>
);

const FAQ: [string, ReactNode][] = [
  [
    'A unidade aparece no Comece, mas sem a aula experimental. Por quê?',
    'Confira se a unidade está ativa, com endereço e agenda. Se ela cobra a experimental, falta a validação por WhatsApp ou o valor da aula: peça ao time de sistema. A Efí não é o motivo.',
  ],
  ['A unidade que dá a experimental de graça precisa de certificado PIX?', 'Não. O certificado PIX só importa para a unidade que cobra a experimental.'],
  [
    'O certificado venceu numa unidade que cobra. O que acontece?',
    'A unidade deixa de cobrar e a experimental passa a ser oferecida de graça, sem erro algum. Envie o certificado novo pela janela Certificado assim que o aviso de vencimento chegar.',
  ],
  [
    'Preenchi Client Id e Client Secret e a unidade continua sem cobrar.',
    <>
      Falta o certificado PIX válido (ou ele venceu). Abra o botão <strong>Certificado</strong> e veja a data de expiração.
    </>,
  ],
  [
    'Posso copiar de uma unidade de outro franqueado?',
    'Não faça isso. As credenciais são da conta Efí de quem recebe o dinheiro. Copie só entre unidades do mesmo franqueado que usam a mesma conta.',
  ],
  ['Onde o franqueado consegue o arquivo .p12?', 'Na conta Efí da unidade. Se ele não souber gerar, abra um chamado para o time de sistema orientar.'],
  [
    'A unidade nova ainda não tem agenda. Aparece?',
    'Não. A unidade precisa estar ativa, com endereço e com agenda (individual ou em grupo) para aparecer no Comece.',
  ],
  ['Quem muda o Client Id e o Client Secret?', 'Quem tem acesso à tela Rede. Guarde os dados com cuidado: o Client Secret é uma senha.'],
];

const Faq = () => (
  <Section id="faq">
    <SectionHeader eyebrow="Dúvidas comuns" title="Perguntas frequentes e cuidados" />
    <div className="divide-y divide-[#231F20]/10 border-y border-[#231F20]/10">
      {FAQ.map(([pergunta, resposta]) => (
        <div key={pergunta} className="py-4">
          <p className="font-bold text-primary">{pergunta}</p>
          <p className="mt-1.5 text-[14px] leading-relaxed text-[#2b2b2b]">{resposta}</p>
        </div>
      ))}
    </div>
    <Callout tom="red" className="mt-6">
      <strong>Resumo:</strong> a experimental gratuita só exige unidade ativa com agenda. Quem cobra precisa de certificado PIX válido: sem ele, a
      aula sai de graça. Confira em unidade, aba Brasil, botão Certificado.
    </Callout>
  </Section>
);

// ── Página ─────────────────────────────────────────────────────────────────

const ManualCertificadoPix = () => (
  <MainLayout>
    <div className="mx-auto w-full max-w-5xl">
      <div className="mb-5">
        <Link
          to="/tutoriais"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ChevronLeft className="h-4 w-4" />
          Guias e Tutoriais
        </Link>
      </div>

      <article
        className="overflow-hidden rounded-2xl border border-[#231F20]/10 bg-white shadow-sm"
        style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
      >
        {/* Capa: os círculos concêntricos do manual, desenhados em CSS */}
        <header className="relative overflow-hidden bg-[#231F20] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
          <div className="pointer-events-none absolute -right-28 top-1/2 hidden -translate-y-1/2 md:block" aria-hidden>
            <div className="flex h-[420px] w-[420px] items-center justify-center rounded-full border-[3px] border-primary/40">
              <div className="flex h-[300px] w-[300px] items-center justify-center rounded-full border-[3px] border-primary/80">
                <div className="h-[150px] w-[150px] rounded-full bg-primary" />
              </div>
            </div>
          </div>
          <div className="relative max-w-xl">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-white/85">
              <span className="h-4 w-1 bg-primary" />
              Manual das consultoras · PureSystem
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              Aula experimental
              <br />e certificado PIX
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              O que a unidade precisa ter para a aula experimental aparecer na página Comece e, quando ela é paga, como manter o certificado PIX em
              dia.
            </p>
            <div className="mt-6 h-1 w-20 rounded-full bg-primary" />
            <p className="mt-8 text-xs tracking-[0.15em] text-white/60">Versão 1.0 · Dezembro de 2026</p>
          </div>
        </header>

        <Sumario />
        <VisaoGeral />
        <Passo1 />
        <Passo2 />
        <Passo3 />
        <Passo4 />
        <Faq />

        {/* Contracapa */}
        <footer className="bg-[#231F20] px-6 py-12 text-center text-white sm:px-10">
          <p className="text-sm text-white/75">Aula experimental e certificado PIX · PureSystem · Manual das consultoras</p>
          <a href="#sumario" className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-white/60 hover:text-white">
            <ArrowUp className="h-3.5 w-3.5" />
            Voltar ao sumário
          </a>
        </footer>
        <div className="h-3 bg-primary" />
      </article>
    </div>
  </MainLayout>
);

export default ManualCertificadoPix;
