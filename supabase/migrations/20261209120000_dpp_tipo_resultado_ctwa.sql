-- Mídia adicional: o que conta como resultado de cada conjunto da Meta.
-- Pedido do Renan (09/12/2026): conjunto de clique para o WhatsApp (CTWA)
-- conta conversas iniciadas; o resto continua contando cadastro (no painel,
-- "Aulas experimentais"). Quem preenche é o sync da Meta (dpp-cron-sync-meta e
-- dpp-admin-backfill), pelo destination_type do conjunto.
--
-- Desfazer: primeiro republicar as funções sem a coluna, depois
--   ALTER TABLE public.dpp_ad_sets DROP COLUMN IF EXISTS tipo_resultado;

ALTER TABLE public.dpp_ad_sets
  ADD COLUMN IF NOT EXISTS tipo_resultado text NOT NULL DEFAULT 'cadastro';

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'dpp_ad_sets_tipo_resultado_check') THEN
    ALTER TABLE public.dpp_ad_sets
      ADD CONSTRAINT dpp_ad_sets_tipo_resultado_check CHECK (tipo_resultado IN ('cadastro', 'conversa'));
  END IF;
END $$;

COMMENT ON COLUMN public.dpp_ad_sets.tipo_resultado IS
  'cadastro = cadastro completo (Aulas experimentais); conversa = conversas por mensagem iniciadas (CTWA). Preenchido pelo sync da Meta.';
