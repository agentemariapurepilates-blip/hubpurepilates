-- 20261217120000_data_inicio_pedidos_aporte.sql
-- Pedidos de Campanha Aporte (Aula Experimental e Recrutamento): a unidade escolhe a data de inicio da campanha,
-- inclusive uma data futura (ex.: pedir em dezembro a campanha de janeiro).
--
-- Aplicada em 17/12/2026 pela Management API, com o ok do Renan (o projeto nao usa db push).
--
-- NULL permitido: os pedidos antigos nao tem a data e as telas mostram "Nao informada". A obrigatoriedade nos pedidos
-- novos fica no formulario e nas Edge Functions (send-midia-adicional e send-verba-professores), que validam o
-- formato e recusam inicio antes de hoje + 7 dias corridos (Brasilia; regra do Renan, 17/12/2026). Sem CHECK no banco de proposito: um CHECK contra "hoje" quebraria
-- qualquer UPDATE futuro (aprovar/recusar/editar) de pedidos cuja data ja passou.
--
-- RLS: as policies de INSERT/UPDATE dessas tabelas nao listam colunas (so user_id e status), entao a coluna nova nao
-- precisa de ajuste. O INSERT acontece pelas Edge Functions com o token do usuario, que passam a gravar data_inicio.

ALTER TABLE public.midia_adicional_requests
  ADD COLUMN IF NOT EXISTS data_inicio date;

ALTER TABLE public.verba_professores_requests
  ADD COLUMN IF NOT EXISTS data_inicio date;

COMMENT ON COLUMN public.midia_adicional_requests.data_inicio IS
  'Data de inicio da campanha pedida pela unidade (pode ser futura). Nula nos pedidos anteriores a 17/12/2026.';
COMMENT ON COLUMN public.verba_professores_requests.data_inicio IS
  'Data de inicio da campanha pedida pela unidade (pode ser futura). Nula nos pedidos anteriores a 17/12/2026.';
