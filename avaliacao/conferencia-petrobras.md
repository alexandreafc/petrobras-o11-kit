# O que falta provar na Petrobras

A primeira versão vale como provada no Claude Code e num ambiente OutSystems fora da Petrobras. Os itens abaixo só podem
ser provados com o Copilot da Petrobras, um DSV da Petrobras e o NAFT. Quem provar preenche o resultado, a data e o
papel de quem provou.

| # | O que provar | Como provar | Resultado | Data | Papel |
|---|---|---|---|---|---|
| 1 | O Copilot carrega a `petrobras-o11` e lê a especializada pelo caminho | Num projeto configurado, pedir uma tarefa de tela e ver qual skill ele lê | | | |
| 2 | O Copilot conecta ao MCP local do Service Studio | Registrar o servidor no Copilot corporativo e pedir o resumo do módulo aberto; o `createSessionToken` precisa completar | | | |
| 3 | O `BaseTheme` do tema de um módulo de tela aponta para o tema Petrobras por código | Num módulo de cópia, mudar o `BaseTheme` pela Model API, fazer o merge e publicar no DSV | | | |
| 4 | O BDD Framework pela Model API | Gerar um cenário BDD por código num módulo `_BDD` e rodar | | | |
| 5 | A propriedade de site secreta (`IsSecret`) publica no DSV | Publicar um módulo de cópia com uma propriedade secreta | | | |
| 6 | A sonda de segurança lê um módulo real da Petrobras | Rodar a `petrobras-o11-seguranca` num módulo de cópia e comparar com o Service Studio | | | |
| 7 | A instalação e os issues no GitHub da Petrobras | `npx skills add` do repositório da Petrobras, e um issue de teste aberto pela `petrobras-o11-dev` | | | |
