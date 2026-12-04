## Contexto
Desde 1º de novembro de 2026, as unidades do Simples Nacional emitem a nota fiscal de serviço pelo Emissor Nacional, o sistema do governo, direto pelo PureSystem. O NFe.io deixa de ser usado nessas unidades.

## O que cada unidade precisa para emitir
São três itens. Cada um tem um responsável:

| Item | O que é | Quem resolve |
| **1. Certificado digital** | A1 da empresa (arquivo .pfx) ou cartão/token (A3), enviado na Configuração NF. | Você |
| **2. Percentual do DAS** | O percentual do Simples que sai no DAS do mês. A Pure Pilates já calculou na maioria das unidades, mas o número precisa ser o mesmo do DAS. | Seu contador confere |
| **3. Código de serviço da cidade** | O código que a prefeitura exige na nota. | Pure Pilates, que já conferiu |

## Onde ver o que falta
Na tela Nota Fiscal, se alguma unidade do Simples ainda não puder emitir, aparece uma faixa amarela no topo dizendo quantas unidades são. Clique em **Ver o que falta** para abrir o quadro Situação no Emissor Nacional.

As unidades com pendência aparecem primeiro, e cada pendência diz quem resolve: você, o seu contador ou a Pure Pilates.

| Situação | Significado | Quem age |
| Falta o certificado digital | Envie o certificado A1 (.pfx) com a senha na Configuração NF. | Você |
| Falta o percentual do DAS | É o percentual dos tributos do Simples que aparece no DAS do mês. Peça ao contador e envie à Pure Pilates. | Contador e você |
| Em conferência pela Pure Pilates | Os códigos de serviço das cidades já foram conferidos. Só aparece se faltar algo no cadastro da unidade, e a Pure Pilates corrige. | Pure Pilates |
| Pronta para emitir | A unidade já emite pelo Emissor Nacional. Se o certificado vence em poucos dias, aparece o aviso para enviar o novo a tempo. | Nada a fazer |
| Segue na prefeitura | A unidade não é do Simples Nacional e continua emitindo como hoje. | Nada a fazer |

## Enviar o certificado digital (arquivo A1)
1. Na unidade com "Falta o certificado digital", clique em Enviar certificado. A Configuração NF abre já com essa unidade escolhida.
2. O quadro Situação no Emissor Nacional mostra os três itens da unidade. Ao lado do percentual do Simples aparece o número cadastrado, para você conferir com o seu contador.
3. Mais abaixo, no quadro Emissor Nacional, deixe marcado Arquivo A1.
4. Escolha o arquivo .pfx que a certificadora entregou.
5. Digite a senha do certificado e clique em Enviar certificado.
6. O certificado aparece como válido, com a data de vencimento. O envio já fica salvo: é só fechar a janela.
7. A unidade sai da lista de pendências e fica pronta.

## Certificado em cartão ou token (A3)
- O lugar é o mesmo quadro Emissor Nacional, em qualquer cidade, inclusive São Paulo. Marque Cartão/Token (A3).
- O Agente Local, instalado no computador onde o token está conectado, lista os certificados.
- Escolha o certificado novo e clique em Usar este certificado.
- Na hora de emitir, deixe o token conectado e o Agente aberto.
- A configuração do webservice da prefeitura agora aparece só nas unidades de São Paulo que não são do Simples, como as do Lucro Presumido.

## Percentual do DAS: de onde vem
- **Calculado pelas notas:** a Pure Pilates calculou o percentual da maioria das unidades pelas notas já emitidas no PureSystem. O número aparece na tela.
- **Confira com o contador:** o percentual precisa ser igual ao do DAS do mês. Se for diferente, ou se a unidade estiver com "Falta o percentual do DAS", envie o número certo para a Pure Pilates.
- **Unidade nova:** começa com a alíquota mínima do Simples, de 6%.
- **Segunda sala:** uma segunda sala com o mesmo CNPJ usa o mesmo percentual da unidade principal.

## Emitir as notas
Com a unidade pronta, a emissão é a mesma de sempre:

1. Na aba Notas a Emitir, escolha o período, por exemplo o mês de novembro.
2. Marque os alunos e clique em Gerar Notas. Confira a data e clique em Gerar Notas de novo.
3. Se você marcar alunos de uma unidade que ainda não está pronta, o sistema avisa antes ("Configurações inválidas") e não emite nenhuma nota. Feche o aviso e marque só os alunos das unidades prontas.
4. As notas são emitidas em segundo plano, e você pode continuar usando o sistema.
5. Se o governo recusar alguma nota, o sistema mostra qual aluno e o motivo. Corrija o cadastro do aluno, como o CPF ou o CEP, e emita de novo só essa nota.
6. Na aba Notas Emitidas, as notas do Emissor Nacional aparecem no lote do tipo Nacional. Clique no lote para ver o número de cada nota e baixar o PDF ou o XML.

## Resumo rápido
- Confira a faixa amarela na tela Nota Fiscal e clique em Ver o que falta.
- Envie o certificado (arquivo A1 ou cartão/token A3) na Configuração NF.
- Confira o percentual do DAS com o seu contador.
- O que está com a Pure Pilates, eles resolvem.
- Dúvidas: botão de ajuda no canto da tela Nota Fiscal (abre o manual da página) e a MarIA, que também responde sobre o Emissor Nacional.
