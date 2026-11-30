# CSV sem cabeçalho, motivo "atraso", horários da tarde e uso no celular

## Skills e comandos invocados

Nenhum.

## O que foi pedido, item por item

1. Gerar o relatório final de faltas sem a primeira linha (o cabeçalho com nome, data e etc.).
2. Em Entradas e Saídas, adicionar a opção "atraso" no campo Motivo.
3. Corrigir os horários da tarde: a aula começa 13:30, 14:20, 15:20 e 16:10.
4. No celular, os botões de Entrada/Saída não estão clicáveis e não há Enter para adicionar o aluno; corrigir.
5. Corrigir eventuais problemas.

## Objetivo

Entradas e Saídas utilizável no celular, com os horários e motivos certos, e o CSV de faltas só com os dados.

## Restrições

Gastar poucos tokens, ser objetivo, fazer testes gerais e confirmar o funcionamento.

## Checklist

- [x] 1. CSV de faltas sem cabeçalho
- [x] 2. Motivo "atraso" (tela e servidor)
- [x] 3. Horários da tarde, sem quebrar a leitura de registros antigos
- [x] 4. Celular: Entrada/Saída selecionáveis e botão para adicionar o aluno
- [x] 5. Outros problemas
- [x] Validações: `tsc`, build, `npm test`, integração, e2e e navegador em largura de celular
- [x] Documentação atualizada

## Estado

Concluído em 30/11/2026.

- Decisão do usuário: 17:00 continua, só para saída.
- Suposição adotada: "relatório final de faltas" são os quatro CSVs de faltas do fechamento (Entradas e Saídas). Os arquivos
  de e-mails e o CSV de abonados não mudaram.
- Causa do item 4: a tabela do histórico alargava a página no celular (497 px numa tela de 375 px) e o botão Saída ficava
  fora da tela; além disso, só o Enter adicionava o aluno.
- Item 5: horários antigos continuam legíveis (sem isso o histórico quebraria); motivo ou data inválidos respondem 400.
- Validação: `tsc` e build ok; `npm test` 22/22; unidade do fechamento e abonos 7/7; integração do fechamento 3/3;
  integração da API 17/17; e2e 99/99; navegador a 375 px (selecionar, adicionar, finalizar e gerar CSV), sem erro no console.
