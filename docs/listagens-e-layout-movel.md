# Listagens e uso no celular

## Pesquisa e ordenação

As listagens de alunos, funcionários, cargos, abonos, grade de horários, regras e alertas de faltas, entradas e saídas, frequência e relatórios possuem uma caixa de pesquisa com lupa. A lista da chamada também permite pesquisar aluno por nome ou matrícula. A pesquisa é feita no conteúdo já carregado na tela, sem alterar os dados salvos. Os filtros separados de alunos, funcionários, cargos e abonos foram removidos; cargos e abonos mantêm na listagem a opção de consultar itens inativos. Seletores necessários para escolher turma ou dia de consulta permanecem disponíveis.

Ao lado da pesquisa há os botões `A–Z`, `Z–A` e `Limpar`. Eles organizam a coluna principal de cada listagem (por exemplo, nome do aluno ou do funcionário) e removem a pesquisa e a ordenação quando necessário. Em cargos, o detalhe dos funcionários do cargo acompanha sua linha ao ordenar ou pesquisar.

## Tela do inspetor

No celular, o cabeçalho usa menu lateral e os campos, botões e cartões passam para uma coluna. As ações das tabelas ficam empilhadas, evitando que os botões de abono escapem para a lateral. Quando a tabela precisa de mais espaço, ela permanece rolável horizontalmente sem aumentar a largura da página.

Na frequência por turma, alunos com ausência parcial causada por entrada atrasada aparecem como `Atrasado`, em amarelo. A tela não oferece mais saída em PDF; os arquivos operacionais da escola continuam sendo gerados em CSV na área Entradas e Saídas.

## Botões

Todos os botões de todas as telas têm o mesmo destaque ao passar o cursor: fundo e borda azuis (`--univap-botao-hover`, `#235789`) e texto branco, com transição curta (desligada para quem pede menos movimento no sistema). A regra fica no fim de `css/univap-theme.css` e vale para botões de qualquer cor (primário, verde, amarelo, vermelho, contornado), para o botão "Escolher arquivo" dos anexos e para as opções Entrada/Saída ainda não marcadas em Entradas e Saídas (a opção marcada mantém o verde ou o vermelho). Ficam de fora o fundo escurecido do menu do celular, que é um botão invisível, e o "X" de fechar das janelas, que é só um ícone.
