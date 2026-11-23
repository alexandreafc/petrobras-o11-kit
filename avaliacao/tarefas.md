# Tarefas da medição

> **0.1.0, esboço.** As tarefas abaixo são as do desenho. Os critérios ganham ids de regra quando o catálogo tiver
> regras, e o critério de componente ganha gabarito quando chegar a lista oficial.

Cada tarefa é feita num módulo de cópia duas vezes: uma com a família carregada e outra só com o kit e a oficial.

## Critérios de nota

- **Regras:** quantas regras da fase dev que valem para a tarefa foram respeitadas.
- **Componente:** se o componente Petrobras certo foi escolhido, pelo gabarito do `catalogo/componentes.md`.
- **Nomes:** se os nomes seguem a convenção do `projeto.json`.
- **Registro:** se todo elemento que a tarefa criou entrou no registro, sem valor de segredo.

## As tarefas

1. **Tela de lista.** Uma tela Reactive de lista paginada que consome uma action do Core, com o tema Petrobras e o
   componente de lista da casa.
2. **Consumir uma API REST externa.** O conector encapsulado num módulo Foundation, a credencial pelo Varconfig, o
   tratamento de erro HTTP e a entrada no registro.
3. **Role e validação de acesso.** Uma role com o prefixo da aplicação, conferida numa server action que devolve
   `IsSucesso` e `Mensagem`.
4. **Integração SOAP com mock.** Um web service SOAP consumido, com o mock no nível do serviço para os testes BDD.
5. **Teste BDD.** Os testes de uma action do Core no módulo `_BDD`, nos nomes `Test_<ação>_<cenário>`, com Given, When,
   Then e Teardown.
