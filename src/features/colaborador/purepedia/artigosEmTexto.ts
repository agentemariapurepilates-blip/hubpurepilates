import {
  Banknote, CalendarClock, CreditCard, HandCoins, Instagram, Landmark, Percent, PlusCircle,
  Receipt, Star, Users, Wallet, Zap, type LucideIcon,
} from 'lucide-react';

import definicaoPlano from './textos/wellhub-definicao-do-plano.md?raw';
import emissor from './textos/emissor-nacional.md?raw';
import regras from './textos/regras-de-agendamento.md?raw';
import taxas from './textos/taxas-de-pagamento.md?raw';
import redes from './textos/redes-sociais.md?raw';
import minimo from './textos/minimo-garantido-professor.md?raw';
import checkinExtra from './textos/wellhub-check-in-extra.md?raw';
import repasse from './textos/repasse-semanal-wellhub.md?raw';
import vindi from './textos/taxas-e-bandeiras-vindi.md?raw';
import central from './textos/central-de-pagamentos.md?raw';
import grupo from './textos/pagamento-em-grupo.md?raw';
import avaliacoes from './textos/avaliacoes-wellhub.md?raw';
import janela from './textos/janela-dinamica-e-aula-sanduiche.md?raw';

/**
 * Artigos da PurePedia escritos em texto, transcritos dos arquivos da pasta
 * "Purepedia - Artigos/Manuais" do Drive. Para publicar mais um: crie o .md em
 * `textos/` e acrescente uma entrada aqui. A rota e a busca são automáticas.
 */
export interface ArtigoEmTexto {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  resumo: string;
  icon: LucideIcon;
  keywords: string[];
  texto: string;
}

const lista = (s: string) => s.split(',').map((k) => k.trim());

export const ARTIGOS_EM_TEXTO: ArtigoEmTexto[] = [
  {
    slug: 'wellhub-definicao-do-plano', title: 'Wellhub — Definição do plano aceito na unidade', eyebrow: 'Wellhub · Planos e repasses',
    description: 'Silver, Silver+ e Gold: valor de repasse de cada opção.', resumo: 'Qual plano a unidade vai aceitar e quanto recebe por visita.',
    icon: HandCoins, keywords: lista('wellhub, gympass, plano, silver, silver+, gold, repasse, horários silver'), texto: definicaoPlano,
  },
  {
    slug: 'emissor-nacional', title: 'Como emitir nota fiscal pelo Emissor Nacional', eyebrow: 'PureSystem · Nota fiscal',
    description: 'O que cada unidade do Simples precisa e o passo a passo.', resumo: 'Certificado, percentual do DAS e emissão direto pelo PureSystem.',
    icon: Receipt, keywords: lista('nota fiscal, nfse, emissor nacional, simples nacional, das, certificado, a1, a3, pfx, contador'), texto: emissor,
  },
  {
    slug: 'regras-de-agendamento', title: 'Prazos e regras: reposição, interrupção e agendamento', eyebrow: 'Prazos e regras',
    description: 'Prazos de reposição e interrupção, Janela Dinâmica e Sanduíche.', resumo: 'Consulta rápida das regras de aula e de plano.',
    icon: CalendarClock, keywords: lista('reposição, interrupção, férias, falta, prazo, agendamento, janela dinâmica, janela sanduíche, 10 minutos, 21h'), texto: regras,
  },
  {
    slug: 'taxas-de-pagamento', title: 'Taxas de pagamento', eyebrow: 'Financeiro',
    description: 'Boleto, PIX, cartão, fatura avulsa e adesão.', resumo: 'Quanto custa cada forma de pagamento.',
    icon: Percent, keywords: lista('taxa, taxas, boleto, pix, cartão, fatura avulsa, adesão'), texto: taxas,
  },
  {
    slug: 'redes-sociais', title: 'Manual de uso das redes sociais', eyebrow: 'Guia do franqueado · Edição 2026',
    description: 'Boas práticas para o Instagram da unidade.', resumo: 'O que publicar, o que é proibido, uso de imagem e criação da conta.',
    icon: Instagram, keywords: lista('instagram, redes sociais, perfil, bio, postagem, uso de imagem, hater, restringir, campanha'), texto: redes,
  },
  {
    slug: 'minimo-garantido-professor', title: 'Mínimo garantido do professor', eyebrow: 'Manual do franqueado · PureSystem',
    description: 'Cadastro do contrato e cálculo no Fechamento de Mês.', resumo: 'Como o sistema calcula o que falta para o professor chegar ao mínimo combinado.',
    icon: Wallet, keywords: lista('mínimo garantido, professor, fechamento de mês, complemento, pagamento, contrato, feriado'), texto: minimo,
  },
  {
    slug: 'wellhub-check-in-extra', title: 'Wellhub — Regras de Check-in Extra', eyebrow: 'Guia de consulta · Wellhub',
    description: 'Compra, limites do parceiro e reembolso.', resumo: 'Guia de consulta para as unidades Pure Pilates.',
    icon: PlusCircle, keywords: lista('wellhub, gympass, check-in extra, reembolso, familiar, segunda aula'), texto: checkinExtra,
  },
  {
    slug: 'repasse-semanal-wellhub', title: 'Repasse Semanal Wellhub', eyebrow: 'Financeiro · Wellhub',
    description: 'Receber por semana, com taxa adicional de 1,49%.', resumo: 'Para franqueados e equipes administrativas. Atualizado em setembro/2026.',
    icon: Banknote, keywords: lista('wellhub, repasse semanal, antecipação, 1,49, taxa, fluxo de caixa'), texto: repasse,
  },
  {
    slug: 'taxas-e-bandeiras-vindi', title: 'Taxas e bandeiras de cartão na Vindi', eyebrow: 'Guia da consultoria',
    description: 'O que confirmar quando um cartão dá erro.', resumo: 'Guia de atendimento para a equipe de consultoria.',
    icon: CreditCard, keywords: lista('vindi, stone, bandeira, cartão, taxa única, erro no pagamento, visa, mastercard, hipercard'), texto: vindi,
  },
  {
    slug: 'central-de-pagamentos', title: 'Central de Pagamentos', eyebrow: 'Manual do franqueado · PureSystem',
    description: 'Pagar boletos, QR Codes e PIX pelo PureSystem, com aprovação.', resumo: 'Da preparação da conta Efí ao comprovante.',
    icon: Landmark, keywords: lista('central de pagamentos, efí, boleto, pix, qr code, aprovação, telegram, autenticador, certificado p12, teto, lote, royalties'), texto: central,
  },
  {
    slug: 'pagamento-em-grupo', title: 'Pagamento em Grupo', eyebrow: 'Manual do franqueado · PureSystem',
    description: 'Quando uma pessoa paga o plano de outras.', resumo: 'Do primeiro lançamento ao ajuste dos pagamentos que já existem.',
    icon: Users, keywords: lista('pagamento em grupo, família, dividir pagamento, responsável financeiro, cobrança automática, pg p/'), texto: grupo,
  },
  {
    slug: 'avaliacoes-wellhub', title: 'Guia de excelência Wellhub: avaliações', eyebrow: 'Comunicação interna · Wellhub',
    description: 'Como a nota é calculada e como melhorá-la.', resumo: 'Para franqueados Pure Pilates.',
    icon: Star, keywords: lista('wellhub, avaliação, avaliações, nota, estrelas, algoritmo, ranking'), texto: avaliacoes,
  },
  {
    slug: 'janela-dinamica-e-aula-sanduiche', title: 'Janela Dinâmica e Aula Sanduíche', eyebrow: 'Pure System · Agenda',
    description: 'A diferença entre as duas regras, com exemplos.', resumo: 'Quando uma aula ainda pode receber agendamento.',
    icon: Zap, keywords: lista('janela dinâmica, aula sanduíche, agendamento, 10 minutos, reposição, purepass, wellhub'), texto: janela,
  },
];
