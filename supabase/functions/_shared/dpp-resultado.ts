// O que conta como "resultado" de um conjunto da Meta no painel da unidade.
//
// Fica fora do dpp-meta.ts (que lê o Deno.env ao carregar) para poder ser
// testado no vitest.
//
// Desde 09/12/2026 (pedido do Renan): conjunto de clique para o WhatsApp
// (CTWA) conta CONVERSAS INICIADAS, e não cadastro, porque a campanha dele é
// de conversa. O resto continua contando o cadastro completo, que no painel
// aparece como "Aulas experimentais".

export type MetaAction = { action_type: string; value: string };

export type TipoResultado = 'cadastro' | 'conversa';

// O destino do conjunto diz se ele leva para o WhatsApp. A Meta usa WHATSAPP
// e também destinos combinados (ex.: MESSAGING_MESSENGER_WHATSAPP).
export function tipoResultadoDoConjunto(adSet: { destination_type?: string | null }): TipoResultado {
  return (adSet.destination_type ?? '').toUpperCase().includes('WHATSAPP') ? 'conversa' : 'cadastro';
}

// É a métrica "Conversas por mensagem iniciadas" do Gerenciador de Anúncios.
export const ACAO_CONVERSA_INICIADA = 'onsite_conversion.messaging_conversation_started_7d';

// O Meta retorna o mesmo evento sob dois nomes ao mesmo tempo quando vem do
// Pixel web. Somar inflaciona em dobro. O Ads Manager mostra o namespaced.
export function sumResults(actions: MetaAction[] | undefined, tipo: TipoResultado = 'cadastro'): number {
  if (!actions) return 0;
  if (tipo === 'conversa') {
    const conversa = actions.find((a) => a.action_type === ACAO_CONVERSA_INICIADA);
    return conversa ? Number(conversa.value || 0) : 0;
  }
  const pixel = actions.find(
    (a) => a.action_type === 'offsite_conversion.fb_pixel_complete_registration',
  );
  if (pixel) return Number(pixel.value || 0);
  const generic = actions.find((a) => a.action_type === 'complete_registration');
  if (generic) return Number(generic.value || 0);
  return 0;
}
