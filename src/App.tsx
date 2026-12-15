import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { RotaMarketing } from "@/features/marketing/RotaMarketing";

// PÃ¡ginas lazy-loaded â€” cada uma vira um chunk separado, baixado sÃ³ ao visitar
// Geral (todo mundo vÃª)
const Index = lazy(() => import("./features/geral/home/Index"));
const NovidadesDoMes = lazy(() => import("./features/geral/timeline/NovidadesDoMes"));
const Avisos = lazy(() => import("./features/geral/avisos/Avisos"));
const NovidadesPreview = lazy(() => import("./features/geral/avisos/NovidadesPreview"));
const TutorialMarketing = lazy(() => import("./features/geral/marketing/TutorialMarketing"));
const CalendarioMarketing = lazy(() => import("./features/geral/marketing/CalendarioMarketing"));
const MidiasSociais = lazy(() => import("./features/geral/marketing/MidiasSociais"));
const QuantoValeDomingo = lazy(() => import("./features/geral/domingos/QuantoValeDomingo"));
const MateriaisImplantacao = lazy(() => import("./features/geral/artes/MateriaisImplantacao"));
const PureDesign = lazy(() => import("./features/geral/artes/PureDesign"));
const PureStore = lazy(() => import("./features/geral/pure-store/PureStore"));
const SegredosPilar = lazy(() => import("./features/geral/segredos-pilar/SegredosPilar"));
const EntreMolas = lazy(() => import("./features/geral/entre-molas/EntreMolas"));
const EntreMolasEdicoes = lazy(() => import("./features/geral/entre-molas/Estante"));
const PureDesignEditor = lazy(() => import("./features/geral/artes/PureDesignEditor"));
const Parcerias = lazy(() => import("./features/geral/parcerias/Parcerias"));
const ManualSistema = lazy(() => import("./features/geral/manual/ManualSistema"));
const Tutoriais = lazy(() => import("./features/geral/tutoriais/Tutoriais"));
const OnboardingInstrutor = lazy(() => import("./features/geral/tutoriais/OnboardingInstrutor"));
const ManualComece = lazy(() => import("./features/geral/tutoriais/ManualComece"));
const ManualCertificadoPix = lazy(() => import("./features/geral/tutoriais/ManualCertificadoPix"));
const GuiaMarketingLocal = lazy(() => import("./features/geral/tutoriais/GuiaMarketingLocal"));
const ApresentacaoMarketingLocal = lazy(() =>
  import("./features/geral/tutoriais/GuiaMarketingLocal").then((m) => ({ default: m.ApresentacaoRota })),
);
const AutorizarMidiaAdicional = lazy(() => import("./features/geral/midia-adicional/AutorizarMidiaAdicional"));
const MinhasSolicitacoes = lazy(() => import("./features/geral/midia-adicional/MinhasSolicitacoes"));
const SolicitarVerbaProfessores = lazy(() => import("./features/geral/verba-professores/SolicitarVerbaProfessores"));
const SolicitarMidiaLocal = lazy(() => import("./features/geral/midia-local/SolicitarMidiaLocal"));
const MarketingLocal = lazy(() => import("./features/geral/midia-local/MarketingLocal"));
const Perfil = lazy(() => import("./features/geral/conta/Perfil"));
const Notificacoes = lazy(() => import("./features/geral/conta/Notificacoes"));
const Auth = lazy(() => import("./features/geral/auth/Auth"));
const AguardandoAprovacao = lazy(() => import("./features/geral/auth/AguardandoAprovacao"));
const AuthCallbackMeta = lazy(() => import("./features/geral/auth/AuthCallbackMeta"));
const AuthCallbackTikTok = lazy(() => import("./features/geral/auth/AuthCallbackTikTok"));

// Colaborador (colab + admin)
const Feed = lazy(() => import("./features/colaborador/feed-sede/Feed"));
const PedidosDemanda = lazy(() => import("./features/colaborador/demandas/PedidosDemanda"));
const MidiaAdicionalUnidades = lazy(() => import("./features/colaborador/unidades/MidiaAdicionalUnidades"));
const ColabMidiasSociais = lazy(() => import("./features/colaborador/marketing/ColabMidiasSociais"));
const DashboardMidiaAdicional = lazy(() => import("./features/colaborador/dashboard/DashboardMidiaAdicional"));
const Inauguracoes = lazy(() => import("./features/colaborador/inauguracoes/Inauguracoes"));
const EventoConfirmacao = lazy(() => import("./features/colaborador/evento/EventoConfirmacao"));

// Painel de Indicadores (banco Supabase separado â€” ver integrations/supabase/indicadores.ts)
const IndicadoresVisaoGeral = lazy(() => import("./features/colaborador/indicadores/VisaoGeral"));
const IndicadoresTop10Unidades = lazy(() => import("./features/colaborador/indicadores/Top10Unidades"));
const IndicadoresVisaoDiaria = lazy(() => import("./features/colaborador/indicadores/VisaoDiaria"));
const IndicadoresCronologia = lazy(() => import("./features/colaborador/indicadores/Cronologia"));
const IndicadoresRitmo = lazy(() => import("./features/colaborador/indicadores/RitmoDoMes"));
const IndicadoresAvaliacao = lazy(() => import("./features/colaborador/indicadores/AvaliacaoDeMidia"));
const IndicadoresClusters = lazy(() => import("./features/colaborador/indicadores/ClustersMatriculados"));
const IndicadoresAdministracao = lazy(() => import("./features/colaborador/indicadores/Administracao"));
// Mídia paga — o Cérebro das campanhas e o relatório com a análise da IA.
// Leads RH — candidatos vindos dos formularios de recrutamento do Meta.
const LeadsRH = lazy(() => import("./features/colaborador/leads-rh/LeadsRH"));
const ClienteOculto = lazy(() => import("./features/colaborador/cliente-oculto/ClienteOculto"));
const FormularioClienteOculto = lazy(() => import("./features/colaborador/cliente-oculto/FormularioClienteOculto"));
const PureStoreColaborador = lazy(() => import("./features/colaborador/pure-store/PureStoreColaborador"));
const PedidosPureStore = lazy(() => import("./features/colaborador/pure-store/PedidosPureStore"));
const ProdutosPureStore = lazy(() => import("./features/colaborador/pure-store/ProdutosPureStore"));
const GerenciadorPedidosPureStore = lazy(() => import("./features/colaborador/pure-store/GerenciadorPedidos"));
// PurePedia — base de conhecimento exclusiva dos colaboradores.
const PurePedia = lazy(() => import("./features/colaborador/purepedia/PurePedia"));
const PlaybookWellhub = lazy(() => import("./features/colaborador/purepedia/PlaybookWellhub"));
const MensagensPadraoSuporte = lazy(() => import("./features/colaborador/purepedia/MensagensPadraoSuporte"));
const RespostasRapidasWhatsApp = lazy(() => import("./features/colaborador/purepedia/RespostasRapidasWhatsApp"));
const PermissoesFuncionalidade = lazy(() => import("./features/colaborador/purepedia/PermissoesFuncionalidade"));
const CertificadoA3 = lazy(() => import("./features/colaborador/purepedia/CertificadoA3"));
const WhatsAppGoogleMeuNegocio = lazy(() => import("./features/colaborador/purepedia/WhatsAppGoogleMeuNegocio"));
const ConfiguracaoDeRede = lazy(() => import("./features/colaborador/purepedia/ConfiguracaoDeRede"));
const AgendamentoWellhubAluno = lazy(() => import("./features/colaborador/purepedia/AgendamentoWellhubAluno"));
const TestePagamento = lazy(() => import("./features/colaborador/purepedia/TestePagamento"));
const ManualEletromidia = lazy(() => import("./features/colaborador/purepedia/ManualEletromidia"));
const ArtigoTexto = lazy(() => import("./features/colaborador/purepedia/ArtigoTexto"));

const AgenteDesign = lazy(() => import("./features/colaborador/agentes/agente-design/AgenteDesign"));
const GerarFoto = lazy(() => import("./features/colaborador/agentes/agente-design/GerarFoto"));
const CriacaoLayout = lazy(() => import("./features/colaborador/agentes/agente-design/CriacaoLayout"));
const AgenteMonitoramentoMetricas = lazy(() => import("./features/colaborador/monitoramento/AgenteMonitoramentoMetricas"));
const SaudeDeMarca = lazy(() => import("./features/colaborador/monitoramento/SaudeDeMarca"));
const PureMonitor = lazy(() => import("./features/colaborador/monitoramento/PureMonitor"));
const GerarCertificados = lazy(() => import("./features/colaborador/academy/GerarCertificados"));
const GerarContratos = lazy(() => import("./features/colaborador/academy/GerarContratos"));

// Marketing (só o time de marketing — lista em features/marketing/equipe.ts)
const MarketingInicio = lazy(() => import("./features/marketing/MarketingInicio"));
const BlogDaPure = lazy(() => import("./features/marketing/blog/BlogDaPure"));
const BlogArtigo = lazy(() => import("./features/marketing/blog/BlogArtigo"));
const PreviewCapa = lazy(() => import("./features/marketing/blog/PreviewCapa"));
const ProjetosMarketing = lazy(() => import("./features/marketing/projetos/ProjetosMarketing"));
const ItemMarketing = lazy(() => import("./features/marketing/projetos/ItemMarketing"));

// Admin (sÃ³ admin)
const AdminUsuarios = lazy(() => import("./features/admin/usuarios/AdminUsuarios"));
const MidiaAdicional = lazy(() => import("./features/admin/midia-adicional/MidiaAdicional"));
const MidiaAdicionalUnidade = lazy(() => import("./features/admin/midia-adicional/MidiaAdicionalUnidade"));
const MidiaAdicionalSyncLogs = lazy(() => import("./features/admin/midia-adicional/MidiaAdicionalSyncLogs"));

// Sistema
const NotFound = lazy(() => import("./pages/NotFound"));

const RouteFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
);

const queryClient = new QueryClient();

function App() {
  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          {/* DOIS boundaries, de propÃ³sito.
              O externo nÃ£o usa MainLayout: se o que quebrar for o prÃ³prio
              layout (ou a rota de login, que nÃ£o tem menu), um fallback que
              dependesse dele quebraria junto e a tela ficaria branca de novo.
              O interno usa, para o usuÃ¡rio manter a navegaÃ§Ã£o e conseguir sair
              da tela quebrada sozinho.

              Cobrem TODAS as rotas. Antes sÃ³ o Dashboard tinha boundary, e em
              03/08/2026 a aba InauguraÃ§Ãµes ficou totalmente em branco quando o
              chunk dela nÃ£o carregou, enquanto o Dashboard mostrou o aviso. */}
          <ErrorBoundary withLayout={false}>
          <ErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/aguardando-aprovacao" element={<AguardandoAprovacao />} />
            <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
            <Route path="/feed" element={<ProtectedRoute><Feed /></ProtectedRoute>} />
            <Route path="/novidades" element={<ProtectedRoute><NovidadesDoMes /></ProtectedRoute>} />
            <Route path="/avisos" element={<ProtectedRoute><Avisos /></ProtectedRoute>} />
            <Route path="/pure-store" element={<ProtectedRoute><PureStore /></ProtectedRoute>} />
            <Route path="/segredos-de-pilar" element={<ProtectedRoute><SegredosPilar /></ProtectedRoute>} />
            <Route path="/entre-molas" element={<ProtectedRoute><EntreMolasEdicoes /></ProtectedRoute>} />
            <Route path="/entre-molas/:edicao" element={<ProtectedRoute><EntreMolas /></ProtectedRoute>} />
            <Route path="/calendario-marketing" element={<ProtectedRoute><CalendarioMarketing /></ProtectedRoute>} />
            <Route path="/midias-sociais" element={<ProtectedRoute><MidiasSociais /></ProtectedRoute>} />
            <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
            <Route path="/pedidos-demanda" element={<ProtectedRoute><PedidosDemanda /></ProtectedRoute>} />
            <Route path="/colaborador/evento" element={<ProtectedRoute requireColaborador><EventoConfirmacao /></ProtectedRoute>} />
            <Route path="/colaborador/pure-store" element={<ProtectedRoute requireColaborador><PureStoreColaborador /></ProtectedRoute>} />
            <Route path="/colaborador/pure-store/pedidos" element={<ProtectedRoute requireColaborador><PedidosPureStore /></ProtectedRoute>} />
            <Route path="/colaborador/pure-store/produtos" element={<ProtectedRoute requireColaborador><ProdutosPureStore /></ProtectedRoute>} />
            <Route path="/colaborador/pure-store/gerenciador" element={<ProtectedRoute requireColaborador><GerenciadorPedidosPureStore /></ProtectedRoute>} />
            <Route path="/notificacoes" element={<ProtectedRoute><Notificacoes /></ProtectedRoute>} />
            {/* Artes Prontas foi descontinuada â€” tudo agora em Pure Design. */}
            <Route path="/artes-prontas" element={<Navigate to="/pure-design?tab=prontas" replace />} />
            <Route path="/materiais-implantacao" element={<ProtectedRoute><MateriaisImplantacao /></ProtectedRoute>} />
            <Route path="/parcerias" element={<ProtectedRoute><Parcerias /></ProtectedRoute>} />
            <Route path="/tutorial-marketing" element={<ProtectedRoute><TutorialMarketing /></ProtectedRoute>} />
            <Route path="/autorizar-midia-adicional" element={<ProtectedRoute><AutorizarMidiaAdicional /></ProtectedRoute>} />
            <Route path="/midia-adicional/unidades" element={<ProtectedRoute><MidiaAdicionalUnidades /></ProtectedRoute>} />
            <Route path="/minha-area/minhas-solicitacoes" element={<ProtectedRoute><MinhasSolicitacoes /></ProtectedRoute>} />
            <Route path="/autorizar-verba-professores" element={<ProtectedRoute><SolicitarVerbaProfessores /></ProtectedRoute>} />
            <Route path="/autorizar-midia-local" element={<ProtectedRoute><SolicitarMidiaLocal /></ProtectedRoute>} />
            <Route path="/marketing-local" element={<ProtectedRoute><MarketingLocal /></ProtectedRoute>} />
            <Route path="/manual-sistema" element={<ProtectedRoute><ManualSistema /></ProtectedRoute>} />
            <Route path="/tutoriais" element={<ProtectedRoute><Tutoriais /></ProtectedRoute>} />
            <Route path="/onboarding-instrutor" element={<ProtectedRoute><OnboardingInstrutor /></ProtectedRoute>} />
            <Route path="/comece-pure-pass" element={<ProtectedRoute><ManualComece /></ProtectedRoute>} />
            <Route path="/certificado-pix" element={<ProtectedRoute><ManualCertificadoPix /></ProtectedRoute>} />
            <Route path="/guia-marketing-local" element={<ProtectedRoute><GuiaMarketingLocal /></ProtectedRoute>} />
            <Route path="/guia-marketing-local/:slug" element={<ProtectedRoute><ApresentacaoMarketingLocal /></ProtectedRoute>} />
            <Route path="/pure-design" element={<ProtectedRoute><PureDesign /></ProtectedRoute>} />
            {/* Pure GPT: em teste, só no servidor local — ver Sidebar.tsx. */}
            {import.meta.env.DEV && (
              <Route path="/pure-gpt" element={<Navigate to="/pure-design" replace />} />
            )}
            <Route path="/pure-design/:id" element={<ProtectedRoute><PureDesignEditor /></ProtectedRoute>} />
            <Route path="/agente-design" element={<ProtectedRoute><GerarFoto /></ProtectedRoute>} />
            <Route path="/agente-design/gerar-foto" element={<ProtectedRoute><GerarFoto /></ProtectedRoute>} />
            <Route path="/agente-design/avatares" element={<ProtectedRoute><AgenteDesign /></ProtectedRoute>} />
            <Route path="/agente-design/criacao-layout" element={<ProtectedRoute><CriacaoLayout /></ProtectedRoute>} />
            <Route path="/academy/gerar-certificados" element={<ProtectedRoute requireColaborador><GerarCertificados /></ProtectedRoute>} />
            <Route path="/academy/gerar-contratos" element={<ProtectedRoute requireColaborador><GerarContratos /></ProtectedRoute>} />
            <Route path="/colaborador/midias-sociais/:brand" element={<ProtectedRoute requireColaborador><ColabMidiasSociais /></ProtectedRoute>} />
            {/* InauguraÃ§Ãµes virou seÃ§Ã£o do menu, com uma rota por item. O
                /inauguracoes sozinho continua existindo e leva para a primeira
                delas â€” Ã© o link que jÃ¡ foi divulgado e estÃ¡ no PDF do guia. */}
            <Route path="/inauguracoes" element={<Navigate to="/inauguracoes/nova" replace />} />
            <Route path="/inauguracoes/nova" element={<ProtectedRoute requireColaborador><Inauguracoes /></ProtectedRoute>} />
            <Route path="/inauguracoes/solicitacoes" element={<ProtectedRoute requireColaborador><Inauguracoes /></ProtectedRoute>} />
            <Route path="/inauguracoes/destinatarios" element={<ProtectedRoute requireColaborador><Inauguracoes /></ProtectedRoute>} />
            <Route path="/inauguracoes/relatorio" element={<ProtectedRoute requireColaborador><Inauguracoes /></ProtectedRoute>} />
            {/* Backward compat â€” redireciona pra nova URL */}
            <Route path="/agente-design/criacao-fotos" element={<ProtectedRoute><GerarFoto /></ProtectedRoute>} />
            <Route path="/admin/usuarios" element={<ProtectedRoute requireAdmin><AdminUsuarios /></ProtectedRoute>} />
            <Route path="/minha-area/dashboard" element={<ProtectedRoute><DashboardMidiaAdicional /></ProtectedRoute>} />
            {/* As telas de Dashboard dependem de um segundo banco Supabase, configurado
                por variÃ¡veis do .env.local. Sem elas o mÃ³dulo lanÃ§a na avaliaÃ§Ã£o, e como
                as rotas sÃ£o lazy() isso viraria tela branca no Hub inteiro. O boundary
                segura qualquer erro de render das telas abaixo e mostra a mensagem. */}
            <Route element={<ErrorBoundary area="Dashboard"><Outlet /></ErrorBoundary>}>
              <Route path="/dashboard/visao-geral" element={<ProtectedRoute requireAdmin><IndicadoresVisaoGeral /></ProtectedRoute>} />
              <Route path="/dashboard/top-10-unidades" element={<ProtectedRoute requireAdmin><IndicadoresTop10Unidades /></ProtectedRoute>} />
              <Route path="/dashboard/visao-diaria" element={<ProtectedRoute requireAdmin><IndicadoresVisaoDiaria /></ProtectedRoute>} />
              <Route path="/dashboard/cronologia" element={<ProtectedRoute requireAdmin><IndicadoresCronologia /></ProtectedRoute>} />
              <Route path="/dashboard/ritmo-do-mes" element={<ProtectedRoute requireAdmin><IndicadoresRitmo /></ProtectedRoute>} />
              <Route path="/dashboard/avaliacao-de-midia" element={<ProtectedRoute requireAdmin><IndicadoresAvaliacao /></ProtectedRoute>} />
              <Route path="/dashboard/clusters-matriculados" element={<ProtectedRoute requireAdmin><IndicadoresClusters /></ProtectedRoute>} />
              <Route path="/dashboard/administracao" element={<ProtectedRoute requireAdmin><IndicadoresAdministracao /></ProtectedRoute>} />
            </Route>
            {/* Mídia paga: as duas telas leem tabelas dpp_* e são só de admin.
                O boundary segue o mesmo motivo do Dashboard — erro de render
                aqui não pode derrubar o Hub inteiro. */}
            <Route element={<ErrorBoundary area="Mídia paga"><Outlet /></ErrorBoundary>}>
            </Route>
            {/* Leads RH: dados pessoais de candidatos. Quem entra e decidido
                na propria tela (aba Autorizados) e garantido pela RLS. */}
            {/* Marketing: seção própria no menu, só para o time de marketing. */}
            <Route path="/marketing" element={<ProtectedRoute requireColaborador><RotaMarketing><MarketingInicio /></RotaMarketing></ProtectedRoute>} />
            <Route path="/marketing/blog" element={<ProtectedRoute requireColaborador><RotaMarketing><BlogDaPure /></RotaMarketing></ProtectedRoute>} />
            <Route path="/marketing/blog/:id" element={<ProtectedRoute requireColaborador><RotaMarketing><BlogArtigo /></RotaMarketing></ProtectedRoute>} />
            <Route path="/marketing/projetos" element={<ProtectedRoute requireColaborador><RotaMarketing><ProjetosMarketing /></RotaMarketing></ProtectedRoute>} />
            <Route path="/marketing/projetos/:id" element={<ProtectedRoute requireColaborador><RotaMarketing><ItemMarketing /></RotaMarketing></ProtectedRoute>} />
            <Route path="/leads-rh" element={<ProtectedRoute requireColaborador><LeadsRH /></ProtectedRoute>} />
            <Route path="/cliente-oculto" element={<ProtectedRoute requireColaborador><ClienteOculto /></ProtectedRoute>} />
            <Route path="/cliente-oculto/novo" element={<ProtectedRoute requireColaborador><FormularioClienteOculto /></ProtectedRoute>} />
            {/* PurePedia: exclusiva de colaborador — o gate e na rota, nao so no menu. */}
            <Route path="/purepedia" element={<ProtectedRoute requireColaborador><PurePedia /></ProtectedRoute>} />
            <Route path="/colaborador/assets-marca" element={<Navigate to="/pure-design?tab=assets" replace />} />
            <Route path="/purepedia/playbook-wellhub" element={<ProtectedRoute requireColaborador><PlaybookWellhub /></ProtectedRoute>} />
            <Route path="/purepedia/mensagens-padrao-suporte" element={<ProtectedRoute requireColaborador><MensagensPadraoSuporte /></ProtectedRoute>} />
            <Route path="/purepedia/respostas-rapidas-whatsapp" element={<ProtectedRoute requireColaborador><RespostasRapidasWhatsApp /></ProtectedRoute>} />
            <Route path="/purepedia/permissoes-funcionalidade" element={<ProtectedRoute requireColaborador><PermissoesFuncionalidade /></ProtectedRoute>} />
            <Route path="/purepedia/certificado-a3" element={<ProtectedRoute requireColaborador><CertificadoA3 /></ProtectedRoute>} />
            <Route path="/purepedia/whatsapp-google-meu-negocio" element={<ProtectedRoute requireColaborador><WhatsAppGoogleMeuNegocio /></ProtectedRoute>} />
            <Route path="/purepedia/configuracao-de-rede" element={<ProtectedRoute requireColaborador><ConfiguracaoDeRede /></ProtectedRoute>} />
            <Route path="/purepedia/agendamento-wellhub-aluno" element={<ProtectedRoute requireColaborador><AgendamentoWellhubAluno /></ProtectedRoute>} />
            <Route path="/purepedia/teste-pagamento" element={<ProtectedRoute requireColaborador><TestePagamento /></ProtectedRoute>} />
            <Route path="/purepedia/manual-eletromidia" element={<ProtectedRoute requireColaborador><ManualEletromidia /></ProtectedRoute>} />
            <Route path="/purepedia/:slug" element={<ProtectedRoute requireColaborador><ArtigoTexto /></ProtectedRoute>} />
            <Route path="/minha-area/midia-adicional" element={<ProtectedRoute requireAdmin><MidiaAdicional /></ProtectedRoute>} />
            <Route path="/minha-area/midia-adicional/sync-logs" element={<ProtectedRoute requireAdmin><MidiaAdicionalSyncLogs /></ProtectedRoute>} />
            <Route path="/minha-area/midia-adicional/:slug" element={<ProtectedRoute requireAdmin><MidiaAdicionalUnidade /></ProtectedRoute>} />
            {/* TODO: voltar para `requireAdmin` antes do release. Liberado temporariamente para preview. */}
            <Route
              path="/agente-monitoramento/metricas"
              element={<ProtectedRoute><AgenteMonitoramentoMetricas /></ProtectedRoute>}
            />
            <Route
              path="/agente-monitoramento/saude-de-marca"
              element={<ProtectedRoute><SaudeDeMarca /></ProtectedRoute>}
            />
            <Route
              path="/agente-monitoramento/pure-monitor"
              element={<ProtectedRoute><PureMonitor /></ProtectedRoute>}
            />
            <Route path="/auth/callback/meta" element={<AuthCallbackMeta />} />
            <Route path="/auth/callback/tiktok" element={<AuthCallbackTikTok />} />
            {/* Landing pÃºblica do estudo "Quanto vale um domingo?" (linkada de um aviso) */}
            <Route path="/teste-quanto-vale-domingo" element={<QuantoValeDomingo />} />
            {/* Preview SÃ“ EM DEV, sem login â€” sai do build de produÃ§Ã£o automaticamente. */}
            {import.meta.env.DEV && (
              <Route path="/preview/novidades" element={<NovidadesPreview />} />
            )}
            {import.meta.env.DEV && (
              <Route path="/preview/capa-blog" element={<PreviewCapa />} />
            )}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          </ErrorBoundary>
          </ErrorBoundary>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  );
}

export default App;
