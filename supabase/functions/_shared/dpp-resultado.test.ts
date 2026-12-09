import { describe, it, expect } from 'vitest';
import { ACAO_CONVERSA_INICIADA, sumResults, tipoResultadoDoConjunto, type MetaAction } from './dpp-resultado';

// Ações como a Meta devolve num conjunto de WhatsApp que também tem o Pixel:
// o cadastro aparece, mas o resultado do CTWA é a conversa iniciada.
const acoes: MetaAction[] = [
  { action_type: 'link_click', value: '40' },
  { action_type: ACAO_CONVERSA_INICIADA, value: '6' },
  { action_type: 'onsite_conversion.messaging_first_reply', value: '5' },
  { action_type: 'offsite_conversion.fb_pixel_complete_registration', value: '2' },
  { action_type: 'complete_registration', value: '2' },
];

describe('tipoResultadoDoConjunto', () => {
  it('conjunto que leva para o WhatsApp conta conversa', () => {
    expect(tipoResultadoDoConjunto({ destination_type: 'WHATSAPP' })).toBe('conversa');
    expect(tipoResultadoDoConjunto({ destination_type: 'MESSAGING_MESSENGER_WHATSAPP' })).toBe('conversa');
  });

  it('site, formulário ou destino desconhecido continua contando cadastro', () => {
    expect(tipoResultadoDoConjunto({ destination_type: 'WEBSITE' })).toBe('cadastro');
    expect(tipoResultadoDoConjunto({ destination_type: 'UNDEFINED' })).toBe('cadastro');
    expect(tipoResultadoDoConjunto({ destination_type: null })).toBe('cadastro');
    expect(tipoResultadoDoConjunto({})).toBe('cadastro');
  });
});

describe('sumResults', () => {
  it('conversa: só as conversas iniciadas, sem somar cadastro nem primeira resposta', () => {
    expect(sumResults(acoes, 'conversa')).toBe(6);
  });

  it('conversa sem a ação na resposta dá zero', () => {
    expect(sumResults([{ action_type: 'link_click', value: '3' }], 'conversa')).toBe(0);
    expect(sumResults(undefined, 'conversa')).toBe(0);
  });

  it('cadastro (padrão) segue igual ao antigo: Pixel primeiro, sem contar em dobro', () => {
    expect(sumResults(acoes)).toBe(2);
    expect(sumResults(acoes, 'cadastro')).toBe(2);
  });

  it('cadastro cai no nome genérico quando não há o do Pixel', () => {
    expect(sumResults([{ action_type: 'complete_registration', value: '3' }])).toBe(3);
    expect(sumResults([{ action_type: ACAO_CONVERSA_INICIADA, value: '9' }])).toBe(0);
  });
});
