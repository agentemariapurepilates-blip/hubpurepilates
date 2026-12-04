## O fechamento calcula o complemento por você
Alguns professores são contratados com um valor mínimo: um mínimo garantido por mês, um mínimo por dia trabalhado ou os dois juntos. Agora o contrato fica cadastrado no PureSystem e o Fechamento de Mês soma sozinho o que falta para cada professor chegar ao mínimo combinado.

1. Cadastre o contrato uma vez só, em Configuração de Pagamento do professor. A regra vale em todos os fechamentos seguintes.
2. Feche o mês do mesmo jeito de sempre: Fechamento de Mês, aba Professores.
3. Confira o complemento: a grade de pagamentos ganha a coluna Mín. garantido, já somada ao Total. Ajuste o que precisar e confirme.

## Os contratos mais comuns
| Contrato do professor | Como cadastrar |
| Mínimo garantido por mês (ex.: R$ 2.000) | 1 regra: Por mês, em todos os dias da semana, no valor de R$ 2.000. |
| Misto: mínimo mensal de segunda a sexta e mínimo por dia no sábado | 2 regras: Por mês (seg a sex, R$ 2.000) e Por dia trabalhado (sábado, R$ 150). |
| Só fim de semana: mínimo por dia | 1 regra: Por dia trabalhado (sábado e domingo) no valor do dia. |
| Só terça e quinta: mínimo por dia | 1 regra: Por dia trabalhado (terça e quinta) no valor do dia. |

> Ninguém é esquecido: o mínimo é conferido para todo professor que tem regra cadastrada, em todo fechamento. O professor sem regra continua sendo calculado como antes, sem complemento.

## Cadastrando o contrato do professor
**Professores Contratados › selecione o professor › Configuração de Pagamento** (o sistema pede a sua senha) **› escolha a unidade › Mínimo garantido.** O bloco aparece abaixo da comissão, com as regras que já existem e o formulário para cadastrar uma nova. Para tirar uma regra, clique na lixeira dela.

1. Tipo: "Por dia trabalhado" (o mínimo vale para cada dia) ou "Por mês" (vale para a soma do mês).
2. Dias da semana: em quais dias a regra vale. Pode marcar vários.
3. Valor: por dia ou por mês, conforme o tipo.
4. Início da vigência: a partir de quando o contrato vale.
5. Fim da vigência: opcional. Deixe vazio quando o contrato não tem data de término.
6. Botão +: cadastra a regra. Ela já vale no próximo fechamento.

- **Contrato misto tem duas regras:** uma de cada tipo, com dias da semana diferentes.
- **Dia da semana não repete:** duas regras do mesmo professor, na mesma unidade e no mesmo período, não podem ter dia da semana em comum. O sistema avisa e não cadastra.
- **Professor em duas unidades:** cada unidade tem as suas regras. O complemento é calculado por unidade, com o que o professor ganhou ali.

## Como o sistema calcula
Ao fechar o mês, o sistema soma o que o professor ganhou e compara com o mínimo de cada regra. Se ganhou menos, a diferença vira o complemento. Se ganhou mais, nada muda: o complemento nunca é negativo.

- **O que entra no ganho:** tudo o que o professor ganhou no dia: comissão, Wellhub, TotalPass, ClassPass, Pure Pass, pacotes, aulas experimentais, reposições e estágio.
- **Mínimo por dia conta o dia escalado:** vale cada dia da semana da regra em que o professor tem horário na grade, mesmo que nenhum aluno tenha ido. Nesse dia o mínimo cheio é o complemento.
- **Feriado:** o feriado cadastrado na unidade não gera complemento por dia. No mínimo por mês ele não reduz o mínimo, e o que o professor ganhou nesse dia entra na soma.
- **Mínimo por mês:** soma o que o professor ganhou nos dias da semana da regra. O que ganhou em dias fora da regra não entra.
- **Contrato no meio do mês vale proporcional:** ex.: mínimo de R$ 3.000 começando em 16/09 (setembro, todos os dias): 15 de 30 dias, mínimo de R$ 1.500.

## Exemplo: Marina Souza, setembro de 2026
Contrato misto: Por mês de segunda a sexta (R$ 2.000) e Por dia trabalhado no sábado (R$ 150). Nomes e valores de exemplo.

| Regra | Conferência | Ganhou | Complemento |
| Por mês, seg a sex (R$ 2.000) | Soma dos 22 dias úteis | R$ 1.870,00 | R$ 130,00 |
| Por dia, sábado (R$ 150) | Sábado 05/09 | R$ 120,00 | R$ 30,00 |
| | Sábado 12/09 | R$ 210,00 | R$ 0,00 |
| | Sábado 19/09 | R$ 90,00 | R$ 60,00 |
| | Sábado 26/09 | R$ 150,00 | R$ 0,00 |
| **Mín. garantido no fechamento** | | | **R$ 220,00** |

## No Fechamento de Mês
1. Escolha o mês e as unidades.
2. Clique em Efetuar Fechamento e confirme. O sistema calcula o pagamento de cada professor, inclusive o mínimo garantido.
3. Na janela de pagamentos, confira a coluna Mín. garantido, ajuste o que precisar e clique em Confirmar.

> Para corrigir um valor: a coluna Mín. garantido é calculada pelo sistema e não é editável. Para correção pontual (um dia de unidade fechada, por exemplo), use a coluna Ajustes, que aceita valores positivos e negativos, e clique em Calcular Totais.

## Perguntas frequentes
? O professor ganhou mais que o mínimo. O que acontece?
Nada muda: ele recebe o que ganhou. O mínimo só completa quando o ganho fica abaixo; nunca desconta.

? O professor não deu aula num dia em que estava escalado. Conta?
Conta, no mínimo por dia: o dia escalado sem aluno gera o complemento cheio. A exceção é o feriado cadastrado na unidade.

? A unidade ficou fechada num dia que não é feriado. E agora?
O sistema só conhece os feriados cadastrados. Corrija com um valor negativo na coluna Ajustes do fechamento.

? O professor mudou de horário no meio do mês.
Os dias escalados vêm da grade atual da unidade. Confira a coluna Mín. garantido e ajuste em Ajustes, se for preciso.

? Como mudo o valor do mínimo de um professor?
Não há edição: exclua a regra antiga (lixeira) e cadastre de novo. Para um reajuste a partir de uma data, cadastre a regra antiga com fim da vigência no último dia do valor antigo e a nova com início no primeiro dia do valor novo.

? O professor dá aula em mais de uma unidade.
Cada unidade tem as suas regras. O complemento é calculado por unidade, só com o que o professor ganhou naquela unidade.

? Os fechamentos de meses anteriores mudam?
Não. O cálculo é feito na hora do fechamento. O que já foi confirmado e virou despesa continua como está.

? O relatório em PDF do professor mostra o mínimo?
O PDF não traz uma linha separada para o mínimo garantido; o valor entra no total pago ao professor.

? Quem pode cadastrar o mínimo?
Quem acessa Professores Contratados e abre Configuração de Pagamento, que pede a senha do usuário. O perfil de RH não vê essa configuração.

> Resumo: cadastre o contrato uma vez, feche o mês como sempre e confira a coluna Mín. garantido. Dúvida sobre um valor? Abra o chamado com o nome do professor, a unidade e o mês.
