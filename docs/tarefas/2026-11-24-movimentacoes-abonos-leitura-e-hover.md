# Entradas e saídas, abonos, leitura do fechamento e cor dos botões

## Skills e comandos invocados

- `/skills-aura:aura` (protocolo-tarefa-complexa + diagnosing-bugs + modo-loop-verificacao + graphify).

## O que foi pedido, item por item

1. Na aba **Entradas e Saídas**, um campo de seleção (combobox, como os de dia e horário) com as opções
   `com responsável`, `atestado`, `orientação` e `bilhete`, enviado junto com o registro no CSV, salvo e vinculado ao aluno.
2. Rever a leitura do programa: ele está **duplicando alguns atrasados**; **atrasados não constam no CSV geral e no de
   atrasados** mesmo tendo recebido falta; algumas faltas ele lê, outras não; alguns ele põe no CSV, outros não — vale para
   atrasados, faltas e saídas antecipadas. Verificar se há erro de leitura ou algum "soft delete" (exclusão lógica) por trás.
3. Estética: ao passar o cursor, os botões mudam de cor; **todos devem ter o mesmo padrão de cor** no hover.
4. Na aba **Entradas e Saídas**, um anexo para selecionar imagem, como no abono, salvo e vinculado ao aluno.
5. Aba **Abonos**: quem tem abono recebe falta e aparece nos CSVs de faltas gerais e do dia inteiro; um botão gera o CSV de
   abonados de um período (ex.: 18/10/2026 – 18/11/2026) com os campos matrícula, nome, motivo e período.
6. Depois das correções, testar e verificar o funcionamento.

## Objetivo

As funções acima funcionando de ponta a ponta (tela → API → banco → CSV), a leitura do fechamento confiável
(sem duplicar e sem perder aluno) e os botões com um único padrão de hover, tudo validado por testes.

## Restrições

- Não remover funcionalidades nem mudar regras de negócio fora do pedido.
- Entrega na `main` local com autoria Luana Pinheiro, sem `Co-Authored-By` (memórias do projeto); push só com pedido.

## Contexto encontrado

O commit `ac9282c 23/11` (LuanaPin-Cruz) já tinha trazido os itens 1, 4 e 5 e uma regra global de hover. Esta tarefa
conferiu cada um de ponta a ponta, corrigiu o que estava errado e resolveu o item 2. O banco local `faltas` está vazio:
a reprodução foi feita com cenários sintéticos e bancos descartáveis. O graphify não tem este repositório indexado; a
estrutura foi levantada pela leitura do código.

## Checklist

- [x] 1. Motivo: combobox na tela, gravado na movimentação, sai na coluna `Motivo` dos CSVs. Ajuste: o motivo volta para
  "Selecione" a cada aluno, para não ser herdado pelo seguinte. Conferido no navegador e nos 4 CSVs gerados pela tela.
- [x] 2. Leitura: causa raiz encontrada (chamada geral duplicada lida de jeitos diferentes; painel classificando diferente
  do CSV) e corrigida; sem exclusão lógica escondida. BUG-039 a BUG-041 em `docs/BUG_AUDIT.md`.
- [x] 3. Hover único em todos os botões (inclui "Escolher arquivo" e Entrada/Saída). Conferido no navegador.
- [x] 4. Imagem: anexada e baixada pela rota autenticada; corrigido o 404 em pasta com ponto (BUG-042); "Ver imagem" abre
  numa aba (com download nomeado se o pop-up for bloqueado).
- [x] 5. Abono: falta em todas as aulas do geral e do dia inteiro; CSV de abonados por período com matrícula, nome,
  motivo e período. Conferidos no navegador.
- [x] 6. Validações (abaixo).

## Estado

Concluído. Resultado das validações em 24/11/2026:

- `npx tsc --noEmit`: sem erros; `npm run build`: ok.
- `npm test`: 22/22. `node --test tests/abonos-csv.test.cjs tests/fechamento.test.cjs`: 7/7.
- `tests/fechamento-integracao.test.cjs` (MongoDB isolado): 2/2; o teste novo de duplicatas falha no código anterior.
- `tests/integracao-api.test.cjs`: 17/17. `npm run test:e2e`: 99/99.
- Ciclo de reprodução (3 mil cenários aleatórios × 3 sementes, painel x CSVs): vermelho antes, verde depois.
- Desempenho com 80 mil registros: consultas no mesmo tempo de antes (ver `docs/desempenho.md`).
- Navegador (banco descartável): prévia com motivo e imagem, gravação, histórico, os quatro CSVs, CSV de abonados e hover.

Pendências abertas por esta tarefa: P-019 (excluir movimentação gravada por engano) e o teste P-018 para o usuário.
