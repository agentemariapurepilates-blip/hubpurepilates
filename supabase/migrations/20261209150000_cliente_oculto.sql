-- Cliente oculto (09/12/2026): o time visita unidades como cliente, sem avisar,
-- e registra a visita no Hub (antes era um Google Forms). Uma linha por visita;
-- as respostas do formulário ficam em `respostas` (jsonb), com as chaves
-- definidas em src/features/colaborador/cliente-oculto/perguntas.ts.
--
-- QUEM VÊ: só o time (colaborador ou admin). Franqueado não lê nada daqui.
-- Cada um cria a própria visita; quem preencheu (ou um admin) pode corrigir e
-- apagar.

CREATE TABLE IF NOT EXISTS public.cliente_oculto_visitas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  -- Jornada/rodada a que a visita pertence (ex.: "Jornada de Novembro").
  jornada text NOT NULL,
  nome text NOT NULL DEFAULT '',
  unidade text NOT NULL,
  data_agendamento date,
  data_aula date,
  respostas jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS cliente_oculto_visitas_data_idx ON public.cliente_oculto_visitas (data_aula DESC, created_at DESC);

ALTER TABLE public.cliente_oculto_visitas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Time le visitas de cliente oculto" ON public.cliente_oculto_visitas FOR SELECT TO authenticated
  USING (public.is_colaborador(auth.uid()) OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Time registra a propria visita" ON public.cliente_oculto_visitas FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND (public.is_colaborador(auth.uid()) OR public.has_role(auth.uid(), 'admin')));
CREATE POLICY "Autor ou admin corrige a visita" ON public.cliente_oculto_visitas FOR UPDATE TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
  WITH CHECK (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Autor ou admin apaga a visita" ON public.cliente_oculto_visitas FOR DELETE TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

GRANT SELECT, INSERT, UPDATE, DELETE ON public.cliente_oculto_visitas TO authenticated;

CREATE OR REPLACE FUNCTION public.cliente_oculto_visitas_touch() RETURNS trigger
LANGUAGE plpgsql AS $$ BEGIN NEW.updated_at := now(); RETURN NEW; END $$;
DROP TRIGGER IF EXISTS cliente_oculto_visitas_touch ON public.cliente_oculto_visitas;
CREATE TRIGGER cliente_oculto_visitas_touch BEFORE UPDATE ON public.cliente_oculto_visitas
  FOR EACH ROW EXECUTE FUNCTION public.cliente_oculto_visitas_touch();
