import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Sparkles, MessageCircle, Eye, Send, Clock } from 'lucide-react';
import NewsCard, { NewsPost } from '@/components/novidades/NewsCard';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import {
  Pagination, PaginationContent, PaginationItem,
  PaginationLink, PaginationNext, PaginationPrevious,
} from '@/components/ui/pagination';
import TimelineLandingPage, { hasLandingPage } from '@/components/timeline/TimelineLandingPage';
import QuemViu, { type Visualizador } from './QuemViu';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const POSTS_PER_PAGE = 4;
const FIXED_MONTHS = ['2026-12', '2026-11', '2026-10','2026-09', '2026-08', '2026-07', '2026-06', '2026-05', '2026-04', '2026-03'];

const NovidadesDoMes = () => {
  const { user, loading: authLoading, isApproved, isColaborador, isAdmin } = useAuth();
  const [allPosts, setAllPosts] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [visibilityMap, setVisibilityMap] = useState<Record<string, boolean>>({});
  const [visibilityLoading, setVisibilityLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  // Quem viu cada mês: alimenta o contador e a lista que abre no olhinho.
  const [viewsByMonth, setViewsByMonth] = useState<Record<string, Visualizador[]>>({});

  // Quem viu cada mês, com nome e foto
  const fetchViews = useCallback(async () => {
    try {
      const { data } = await supabase
        .from('timeline_views')
        .select('month_key, user_id, created_at');
      if (!data) return;

      const ids = [...new Set(data.map(v => v.user_id))];
      const { data: perfis } = await supabase
        .from('profiles')
        .select('user_id, full_name, avatar_url')
        .in('user_id', ids);
      const perfilDe = new Map((perfis || []).map(p => [p.user_id, p]));

      const porMes: Record<string, Visualizador[]> = {};
      // Quem viu por último aparece no topo da lista.
      [...data]
        .sort((a, b) => (b.created_at || '').localeCompare(a.created_at || ''))
        .forEach(v => {
          const perfil = perfilDe.get(v.user_id);
          porMes[v.month_key] = porMes[v.month_key] || [];
          porMes[v.month_key].push({
            user_id: v.user_id,
            full_name: perfil?.full_name ?? null,
            avatar_url: perfil?.avatar_url ?? null,
            created_at: v.created_at,
          });
        });
      setViewsByMonth(porMes);
    } catch {
      // Table may not exist yet, ignore
    }
  }, []);

  // Register a view when user selects a month with landing page
  const registerView = useCallback(async (monthKey: string) => {
    if (!user) return;
    try {
      const { error } = await supabase
        .from('timeline_views')
        .upsert(
          { month_key: monthKey, user_id: user.id },
          { onConflict: 'month_key,user_id' }
        );
      if (error) throw error;
      // A tabela guarda uma visualização por pessoa: abrir de novo não soma outra.
      // Recarregar é o que mantém o número e a lista certos.
      await fetchViews();
    } catch {
      // Ignore errors (table may not exist yet)
    }
  }, [user, fetchViews]);

  // Fetch visibility status for all months
  const fetchVisibility = useCallback(async () => {
    try {
      const { data } = await supabase
        .from('timeline_visibility')
        .select('month_key, is_published');
      if (data) {
        const map: Record<string, boolean> = {};
        data.forEach(row => { map[row.month_key] = row.is_published; });
        setVisibilityMap(map);
      }
    } finally {
      setVisibilityLoading(false);
    }
  }, []);

  const handlePublishForAll = async () => {
    if (!selectedMonth) return;
    setPublishing(true);
    try {
      const existing = visibilityMap[selectedMonth] !== undefined;
      if (existing) {
        const { error } = await supabase
          .from('timeline_visibility')
          .update({ is_published: true, published_at: new Date().toISOString(), published_by: user?.id })
          .eq('month_key', selectedMonth);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('timeline_visibility')
          .insert({ month_key: selectedMonth, is_published: true, published_at: new Date().toISOString(), published_by: user?.id });
        if (error) throw error;
      }
      setVisibilityMap(prev => ({ ...prev, [selectedMonth]: true }));
      toast.success('Timeline publicada para todos!');
    } catch (err) {
      console.error(err);
      toast.error('Erro ao publicar timeline.');
    } finally {
      setPublishing(false);
    }
  };

  // Generate month options
  const availableMonths = useMemo(() => {
    const monthsSet = new Set<string>(FIXED_MONTHS);
    allPosts.forEach(post => {
      const monthKey = post.target_month
        ? format(parseISO(post.target_month), 'yyyy-MM')
        : format(new Date(post.created_at), 'yyyy-MM');
      monthsSet.add(monthKey);
    });
    return Array.from(monthsSet)
      .sort((a, b) => b.localeCompare(a))
      .map(value => {
        const [year, month] = value.split('-');
        const date = new Date(parseInt(year), parseInt(month) - 1, 1);
        return { date, label: format(date, 'MMMM yyyy', { locale: ptBR }), value };
      });
  }, [allPosts]);

  useEffect(() => {
    if (availableMonths.length > 0 && !selectedMonth) {
      setSelectedMonth(availableMonths[0].value);
    }
  }, [availableMonths, selectedMonth]);

  const filteredPosts = useMemo(() => {
    if (!selectedMonth) return [];
    return allPosts.filter(post => {
      const monthKey = post.target_month
        ? format(parseISO(post.target_month), 'yyyy-MM')
        : format(new Date(post.created_at), 'yyyy-MM');
      return monthKey === selectedMonth;
    });
  }, [allPosts, selectedMonth]);

  const fetchPosts = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { data: postsData, error } = await supabase
        .from('posts').select('*')
        .eq('post_type', 'novidades')
        .order('pinned', { ascending: false })
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (!postsData?.length) { setAllPosts([]); setLoading(false); return; }

      const userIds = [...new Set(postsData.map(p => p.user_id))];
      const { data: profilesData } = await supabase
        .from('profiles').select('user_id, full_name, email, avatar_url').in('user_id', userIds);
      const profilesMap = new Map(
        (profilesData || []).map(p => [p.user_id, { full_name: p.full_name, email: p.email, avatar_url: p.avatar_url }])
      );

      setAllPosts(postsData.map(post => ({
        id: post.id, title: post.title, content: post.content,
        sector: post.sector as NewsPost['sector'],
        image_url: post.image_url, cover_image_url: post.cover_image_url,
        short_description: post.short_description, target_month: post.target_month,
        video_url: post.video_url, pinned: post.pinned || false,
        created_at: post.created_at, user_id: post.user_id,
        profiles: profilesMap.get(post.user_id) || null, comments: [],
      })));
      setCurrentPage(1);
    } catch (err) {
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // ProtectedRoute já cuida dos redirects de auth

  useEffect(() => {
    if (user && isApproved) { fetchPosts(); fetchVisibility(); fetchViews(); }
  }, [user, isApproved, fetchPosts, fetchVisibility, fetchViews]);

  useEffect(() => {
    if (!user) return;
    let debounceTimer: ReturnType<typeof setTimeout>;
    const channel = supabase
      .channel('novidades-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => fetchPosts(), 1500);
      })
      .subscribe();
    return () => { clearTimeout(debounceTimer); supabase.removeChannel(channel); };
  }, [user, fetchPosts]);

  useEffect(() => { setCurrentPage(1); }, [selectedMonth]);

  // Register view when user sees a timeline landing page
  useEffect(() => {
    if (selectedMonth && hasLandingPage(selectedMonth) && user) {
      registerView(selectedMonth);
    }
  }, [selectedMonth, user, registerView]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);
  const handlePageChange = (page: number) => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  // Visibility logic
  const monthHasLandingPage = selectedMonth ? hasLandingPage(selectedMonth) : false;
  const isMonthPublished = selectedMonth ? visibilityMap[selectedMonth] === true : false;
  const isFranqueado = !isColaborador;

  // What to show:
  // - Still loading visibility → show loading (avoids false "em breve" flash for franqueados)
  // - Landing page exists + published → everyone sees it
  // - Landing page exists + NOT published + colaborador/admin → sees landing page (preview)
  // - Landing page exists + NOT published + franqueado → sees "em breve"
  // - No landing page → legacy feed
  const showLandingPage = monthHasLandingPage && (isMonthPublished || isColaborador);
  const showComingSoon = monthHasLandingPage && !isMonthPublished && isFranqueado && !visibilityLoading;
  const showLegacyFeed = !monthHasLandingPage && !visibilityLoading;

  if (authLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl sm:text-2xl font-heading font-bold flex items-center gap-2">
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            Timeline do Mês
          </h1>
          <p className="text-sm text-muted-foreground mt-1 max-w-xl">
            Nossa timeline agora mudou e está muito mais fácil de acessar. Através do nosso hub, você consegue ver todos os conteúdos do mês atual e os anteriores, garantindo mais transparência e facilidade.
          </p>
        </div>

        {/* Month filter */}
        {availableMonths.length > 0 && (
          <ScrollArea className="w-full mb-6">
            <div className="flex gap-2 pb-2">
              {availableMonths.map(month => {
                const vistas = viewsByMonth[month.value] || [];
                const mostrarOlho = hasLandingPage(month.value) && vistas.length > 0;
                return (
                  // Div, e não Button: o olhinho dentro do chip é clicável por conta própria.
                  <div
                    key={month.value}
                    className={cn(
                      buttonVariants({ variant: selectedMonth === month.value ? 'default' : 'outline', size: 'sm' }),
                      'gap-1 whitespace-nowrap p-0 pl-3',
                      mostrarOlho ? 'pr-1' : 'pr-3',
                    )}
                  >
                    <button
                      type="button"
                      className="flex h-full items-center capitalize"
                      onClick={() => setSelectedMonth(month.value)}
                    >
                      {month.label}
                    </button>
                    {mostrarOlho && (
                      <QuemViu mes={month.label} pessoas={vistas} podeVerLista={isColaborador || isAdmin} />
                    )}
                  </div>
                );
              })}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        )}

        {/* Admin publish bar */}
        {isAdmin && monthHasLandingPage && !isMonthPublished && !visibilityLoading && (
          <div className="mb-6 flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
            <Eye className="h-5 w-5 text-primary shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">Modo pré-visualização</p>
              <p className="text-xs text-muted-foreground">
                Apenas colaboradores podem ver esta timeline. Franqueados verão &quot;em breve&quot;.
              </p>
            </div>
            <Button
              onClick={handlePublishForAll}
              disabled={publishing}
              className="gap-2"
            >
              <Send className="h-4 w-4" />
              {publishing ? 'Publicando...' : 'Publicar para todos'}
            </Button>
          </div>
        )}

        {/* Content */}
        {monthHasLandingPage && visibilityLoading && !isColaborador && (
          <div className="space-y-6">
            <Skeleton className="h-64 w-full rounded-xl" />
            <Skeleton className="h-40 w-full rounded-xl" />
            <Skeleton className="h-40 w-full rounded-xl" />
          </div>
        )}

        {showLandingPage && (
          <TimelineLandingPage monthKey={selectedMonth!} />
        )}

        {showComingSoon && (
          <Card className="border-primary/10">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-primary/10 p-4 mb-4">
                <Clock className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">Em breve</h3>
              <p className="text-muted-foreground max-w-md">
                A timeline de{' '}
                <span className="capitalize font-medium text-foreground">
                  {availableMonths.find(m => m.value === selectedMonth)?.label}
                </span>{' '}
                com as últimas novidades da Pure Pilates está sendo preparada. Fique ligado!
              </p>
            </CardContent>
          </Card>
        )}

        {showLegacyFeed && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="space-y-6">
                {[1, 2, 3, 4].map(i => (
                  <Card key={i} className="overflow-hidden">
                    <Skeleton className="h-48 w-full" />
                    <CardContent className="p-5">
                      <Skeleton className="h-5 w-24 mb-3" />
                      <Skeleton className="h-6 w-3/4 mb-3" />
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-2/3 mb-4" />
                      <Skeleton className="h-8 w-32" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredPosts.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <MessageCircle className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">Nenhuma novidade neste mês</h3>
                  <p className="text-muted-foreground text-center">
                    Volte mais tarde para conferir as atualizações.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="space-y-6">
                  {paginatedPosts.map(post => (
                    <NewsCard key={post.id} post={post} onPostUpdated={fetchPosts} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <Pagination className="mt-6">
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                          className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                      </PaginationItem>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            isActive={page === currentPage}
                            onClick={() => handlePageChange(page)}
                            className="cursor-pointer"
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      <PaginationItem>
                        <PaginationNext
                          onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                          className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default NovidadesDoMes;
