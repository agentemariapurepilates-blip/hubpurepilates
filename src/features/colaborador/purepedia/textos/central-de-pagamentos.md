## O que é e para que serve
A Central de Pagamentos paga as contas da unidade pela conta Efí da própria unidade, a mesma que já recebe as mensalidades. Você cola o boleto, o QR Code ou a chave PIX no PureSystem, alguém com permissão aprova, e o sistema paga e registra a despesa. **Nada sai sem aprovação.**

1. Lançar: cole o código ou anexe o documento, confira a prévia e escolha a despesa.
2. Aprovar: o aprovador recebe a lista no Telegram ou aprova na tela com o autenticador.
3. Pagar: o sistema manda o pagamento para a Efí na data marcada.
4. Confirmar: a Efí confirma, o status vira Realizado e quem lançou recebe o aviso.

| Quem | Funcionalidade | O que faz |
| Lança | 239 | Prepara o pagamento (ex.: recepção ou gerente). Não consegue pagar sozinho. |
| Aprova | 240 | Libera o pagamento e altera os tetos diários. |
| Franqueado | 239 + 240 | Pode lançar e aprovar. Os perfis de franqueado já vêm com as duas. |

Para pagar despesas já lançadas, quem lança também precisa ver a tela Despesas (funcionalidade 21). Funções novas no perfil só valem depois de sair e entrar de novo.

## Configuração rápida: na Efí
Faça uma única vez por unidade, na ordem. Tenha à mão o acesso ao painel da conta Efí da unidade e o login do PureSystem.

1. Entre no painel Efí Empresas (app.sejaefi.com.br) com o acesso da conta da unidade. Se tiver várias contas, confira no topo se está na conta certa.
2. No menu da esquerda, clique em API e depois em Aplicações.
3. Na aplicação que já existe, clique nos três pontinhos > Configurações. Não crie outra aplicação.
4. Abra o bloco API Pix e, na coluna Produção, marque: Enviar Pix, Consultar pix enviado, Pagar QR Code Pix e Baixar comprovante Pix.
5. Confira se Consultar e Alterar Chaves aleatórias e Consultar e Alterar Webhooks estão marcadas. Não desmarque nada.
6. Na mesma janela, abra o bloco API Pagamento de Contas e marque as 5 permissões.
7. Marque o aceite "Li e concordo com os Termos e Condições". Sem ele, a API não é ativada.
8. Clique em Continuar e confirme com a senha ou o token que a Efí pedir.

Se a unidade ainda não tem nenhuma aplicação, crie uma e envie o Client ID e o Client Secret ao TI da franqueadora. A coluna Homologação é para testes e não é usada.

### Permissões da API Pix
| Permissão | Para que o PureSystem usa | Código |
| Enviar Pix | Pagar PIX para uma chave | pix.send |
| Consultar pix enviado | Confirmar que o PIX saiu (E2E) | gn.pix.send.read |
| Pagar QR Code Pix | Pagar QR Code e PIX copia e cola | gn.qrcodes.pay |
| Baixar comprovante Pix | Baixar o comprovante em PDF | |
| Consultar e Alterar Chaves aleatórias | Ler ou criar a chave PIX da conta | gn.pix.evp.read, gn.pix.evp.write |
| Consultar e Alterar Webhooks | Baixa automática dos PIX dos alunos | webhook.read, webhook.write |

Não são necessárias: Enviar Pix para mesma titularidade, Pix Automático, split, MED, lote e relatórios.

### Permissões da API Pagamento de Contas
| Permissão | Para quê | Código |
| Consultar código de barras | Ler o boleto e mostrar a prévia | gn.barcode.read |
| Solicitar pagamento de código de barras | Pagar o boleto | gn.barcode.pay.write |
| Consultar pagamento solicitado | Acompanhar o status | gn.barcode.pay.read |
| Criar/alterar Webhook de pagamento | Cadastrar o aviso de boleto pago | payment.webhook.write |
| Consultar Webhook de pagamento | Conferir o aviso de boleto pago | payment.webhook.read |

Os dois webhooks são opcionais, mas recomendados: sem eles o sistema confere o boleto pago só a cada 6 horas.

## Certificado, limites e contrato
### Certificado digital (.p12)
9. Veja se a unidade já tem certificado válido: no PureSystem, Administração > Unidades > selecione a unidade > Configurações > Certificado PIX (Data de Expiração); ou na Efí, API > Meus certificados, aba Produção. Vale por mais de 30 dias? Não gere outro: pule para o passo 12.
10. Só se não houver certificado ou ele vencer em até 30 dias: na Efí, em Meus certificados, clique em Criar novo certificado e baixe o .p12 na hora.
11. No PureSystem, em Unidades > Configurações > Certificado PIX, clique em Procurar, escolha o .p12 e Confirmar.

A Efí não deixa baixar o mesmo certificado depois: se perder o arquivo, gere outro.

### Limites e contrato do PIX
12. Na Efí, abra Configurações de conta > Limites > Configurar limites.
13. Escolha a origem API e confira os limites de Pix e de Pagamento de contas e boletos. Se forem menores que o que a unidade paga por dia, peça o aumento.
14. Assine o contrato do PIX que a Efí envia ao e-mail do responsável. Sem a assinatura, o envio de PIX pode ficar bloqueado.

No Pix, o limite é por destino: confira pessoas físicas, empresas e você mesmo ou contatos. O limite de boletos pode ser somado entre todas as contas PJ do mesmo titular. Além do limite da Efí, a Central tem teto diário por conta (padrão de R$ 50.000 em PIX por chave e R$ 50.000 em boletos + QR Codes). O pagamento precisa caber nos dois.

## Preparar o PureSystem
15. Abra Financeiro > Central de Pagamentos e clique em Contas.
16. Na unidade, clique em Verificar conta. Tudo verde: pronta. Item vermelho: corrija na Efí e verifique de novo.
17. Telegram: abra Agente de IA > Telegram, clique em Conectar Telegram, leia o QR Code e toque em Iniciar.
18. Autenticador (junto com o Telegram ou no lugar dele): na Central, clique em Autenticador e siga a tela.
19. Na Central, clique em Novo pagamento, cole o boleto, o QR Code ou a chave PIX, confira a prévia e confirme.
20. O aprovador recebe o pedido e aprova. Acompanhe o status na aba Pagamentos.

Cada aprovador precisa de pelo menos um dos dois (Telegram ou autenticador). Só o autenticador permite alterar os tetos diários.

### Acessos
| Para | Precisa no perfil |
| Ver a Central e lançar | 239 |
| Aprovar pagamentos e alterar tetos | 240 |
| Pagar despesas já lançadas | 239 + 21 (Despesas) |
| Enviar o certificado | 42 (Cadastro de unidades) |

Cada pessoa só vê as unidades vinculadas ao usuário dela. Para dar uma função a um funcionário, peça ao TI da franqueadora. Unidade bloqueada pela franqueadora não lança nem aprova.

A janela Contas mostra o que você pode fazer em cada unidade, quantos pagamentos aguardam, o uso de hoje contra os tetos (âmbar a partir de 80%, vermelho em 100%) e as ações: Pagar despesas em aberto, Favorecidos, Tetos, Verificar conta e Reenviar pedido de aprovação.

### Itens do Verificar conta
| Item | Se não estiver verde |
| Credenciais Efí | Sem aplicação cadastrada ou credenciais recusadas. Fale com o TI. |
| Certificado .p12 | Gere um novo na Efí e envie em Unidades > Certificado PIX. |
| PIX e QR Code | Faltam permissões da API Pix. |
| Boleto | API Pagamento de Contas não ativa ou sem permissões, incluindo o aceite dos Termos. |
| Aviso de boleto pago | Amarelo não impede de pagar. Marque os dois webhooks e verifique de novo. |

## Telegram e autenticador
### Vincular o Telegram
1. Instale o Telegram no celular.
2. No PureSystem, abra Agente de IA (menu Administração) e clique em Telegram.
3. Clique em Conectar Telegram. Aparece um QR Code.
4. Leia o QR Code com a câmera. O Telegram abre a conversa com o @puresystem_bot.
5. Toque em Iniciar. A tela mostra Conectado sozinha.

O link vale 10 minutos e só pode ser usado uma vez. Sem a tela Agente de IA no perfil, peça ao TI ou use o autenticador. Use bloqueio de tela no celular e, se perder o aparelho, clique em Desconectar.

### Ativar o autenticador
1. Instale o Google Authenticator, Microsoft Authenticator ou Authy.
2. Na Central, clique em Autenticador, digite a senha do PureSystem e clique em Começar.
3. No app, adicione a conta lendo o QR Code (ou digite a chave).
4. Digite o código que o app mostra e clique em Ativar.
5. Guarde os 10 códigos de recuperação, que aparecem uma única vez, marque a confirmação e clique em Concluir.

Cada código de recuperação vale uma vez. 5 códigos errados em 15 minutos travam a conferência por alguns minutos. Perdeu o celular: use Desativar com um código de recuperação e a senha; sem os códigos, peça ao TI.

## Lançar pagamentos
### Boleto ou QR Code
1. Clique em Novo pagamento.
2. Cole a linha digitável, o código de barras ou o PIX copia e cola. Também dá para colar um print (Ctrl+V), arrastar a imagem ou o PDF.
3. Confira a prévia: beneficiário, banco, vencimento, valor, multa, juros e desconto.
4. Data do pagamento: já vem com o vencimento (próximo dia útil se cair em fim de semana ou feriado). Data futura agenda para as 08:00.
5. Despesa que será criada: escolha o tipo e confira a descrição.
6. Clique em Adicionar ao lote ou em Pagar agora (pede a senha).

Mande o documento, não só o código: com PDF ou print o sistema lê também quem recebe, vencimento e assunto. Confira sempre. A despesa é lançada na hora; se o pagamento falhar, expirar ou for rejeitado, ela continua em aberto: pague de novo ou exclua na tela Despesas.

### PIX por chave e despesas já lançadas
1. No Novo pagamento, cole a chave: e-mail, telefone, CPF/CNPJ ou chave aleatória.
2. Se for um favorecido cadastrado, os dados vêm prontos. Senão, preencha o nome e, se quiser, o CPF/CNPJ.
3. Informe valor e data (hoje paga ao aprovar), tipo e descrição da despesa.

Para despesas já lançadas: Contas > Pagar despesas em aberto, marque as despesas e escolha PIX por chave ou boleto / QR Code. A lista começa no mês atual. Os favorecidos ficam em Contas > Favorecidos.

### Cobranças da franqueadora
Royalties, taxa de propaganda e taxa de sistema podem ser pagas pela conta da unidade.

1. Na tela Despesas, clique em Cobranças.
2. Na cobrança, clique no ícone de banco: aparecem o valor de agora (com juros, se venceu), a conta e as despesas que serão criadas.
3. Confira e clique em Adicionar ao lote ou Pagar agora.

O sistema cria uma despesa por unidade e tipo, e o PIX sai de uma conta só. Para várias de uma vez, marque as cobranças e use o ícone de lote. Ícone desligado: passe o mouse para ver o motivo.

### Lote de pagamentos
1. Em cada pagamento, clique em Adicionar ao lote.
2. Abra o Lote, confira os itens e clique em Confirmar lote.
3. Digite a senha. Os pagamentos ficam Aguardando aprovação e a lista vai para o Telegram dos aprovadores.

O lote fica só neste navegador até ser confirmado. É tudo ou nada: se um item tiver problema, nada é gravado e ele fica marcado em vermelho. Máximo de 50 pagamentos.

## Aprovar pagamentos
### Pelo Telegram
1. Leia a lista: tipo, quem recebe, valor, vencimento, quando paga e quem lançou.
2. Reconhece tudo? Toque em Aprovar todos. Algum item estranho? Rejeitar todos e peça para lançar de novo só o certo.
3. O bot responde com o resultado.

Aprovar libera exatamente os itens daquela mensagem. Os botões valem por 24 horas; depois, use Reenviar pedido de aprovação.

### Na tela, com o autenticador
1. Abra a aba Aguardando minha aprovação. O botão (i) mostra os detalhes.
2. Marque os pagamentos e clique em Aprovar selecionados (ou Rejeitar selecionados).
3. Confira o resumo e digite o código de 6 dígitos.

Com mais de um aprovador, o primeiro que agir decide. Boleto ou QR Code que passou do prazo vira Expirado. Pagamento alterado fora do PureSystem é bloqueado.

## Acompanhar e segurança
Na aba Pagamentos, quem só lança vê as próprias ordens; quem aprova vê todas da conta.

| Status | Significado |
| Aguardando aprovação | Espera um aprovador. |
| Agendado | Aprovado; sai na data marcada. |
| Em processamento | Enviado à Efí, aguardando confirmação. |
| Pago (aguardando confirmação do banco) | Boleto pago; falta o banco de quem recebe confirmar. |
| Realizado | Pago e confirmado. |
| Falha | A Efí recusou: veja o motivo. |
| Verificar pagamento | Boleto com resultado incerto: confira no extrato da Efí. |
| Rejeitado, Expirado ou Cancelado | Não foi pago. |

Ações da linha: Detalhes, Comprovante, Atualizar status, Reenviar (sem risco de pagar duas vezes), Cancelar e Confirmar como pago.

- Nada sai sem aprovação.
- Se nenhum aprovador tem Telegram nem autenticador, não dá nem para lançar ("Ninguém pode aprovar esta conta").
- Pagamento alterado fora do sistema é bloqueado.
- O mesmo boleto ou QR Code não entra duas vezes enquanto houver ordem ativa.
- Avisos do robô vão para o e-mail da unidade.
- Em Simular acesso não é possível aprovar, alterar tetos nem mexer no autenticador.

**Tetos diários:** em Contas > Tetos > Alterar tetos, informe os novos valores e o código do autenticador. Vale na hora e fica no histórico com o seu nome. O teto é conferido ao lançar e de novo antes de pagar.

## Perguntas frequentes
? Não vejo a Central de Pagamentos no menu.
O perfil precisa da funcionalidade 239 ou 240. Depois de liberada, saia e entre de novo.

? Não vejo uma das minhas unidades.
Só aparecem as unidades vinculadas ao seu usuário. Peça ao TI para vincular.

? A unidade não consegue pagar (erro de permissão ou certificado).
Em Contas, clique em Verificar conta, corrija na Efí e verifique de novo.

? Ao enviar o certificado deu "insufficient_scope".
Marque Consultar e Alterar Chaves aleatórias e Consultar e Alterar Webhooks (API Pix) e envie de novo.

? A Efí recusou o pagamento por limite.
Confira em Configurações de conta > Limites (origem API) e peça o aumento.

? Paguei o boleto, saiu da conta, mas continua "Em processamento".
A Efí pode levar algumas horas. Use Atualizar status. Se passar de um dia, use Verificar conta.

? O pedido de aprovação não chegou no meu Telegram.
Na aba Aguardando minha aprovação, clique em Reenviar pedido de aprovação, ou aprove ali com o autenticador.

? Apareceu "Ninguém pode aprovar esta conta".
Vincule o Telegram ou ative o autenticador de quem aprova.

? O favorecido veio como "Boleto Itaú" (ou outro banco).
O banco não informou quem recebe. Envie o PDF ou o print, ou digite o nome no campo Favorecido.

? O vencimento apareceu como "a conferir".
A data foi lida do documento. Confira no documento; o prazo e o valor não mudam.

? A data do pagamento veio diferente de hoje.
Ela vem igual ao vencimento. Para pagar antes, troque a data; no PIX, limpe o campo para pagar ao aprovar.

? Um PIX ficou em Falha.
Veja o motivo. Se foi resolvido, use Reenviar; senão, Cancelar.

? Um boleto ficou em "Verificar pagamento".
Confira no extrato da Efí: se saiu, Confirmar como pago; se não, marque "Conferi no extrato que NÃO saiu" e cancele ou pague de novo.

? O lote sumiu.
O lote fica só no navegador até ser confirmado.

? Deu "Teto diário ... seria ultrapassado".
Pague em outro dia ou peça a um aprovador para ajustar o teto.

? Deu "Este boleto/QR Code já está em outra ordem de pagamento ativa".
Confira na aba Pagamentos antes de pagar de novo.

? O código do autenticador não é aceito.
Deixe o horário do celular automático e digite o código atual. Depois de 5 erros em 15 minutos, espere.

? Onde pego o comprovante?
Na aba Pagamentos, no ícone de download da linha.

> Precisa de ajuda: pergunte à MarIA (ícone de ajuda de cada tela ou no Telegram) ou abra um chamado para o TI da franqueadora.
