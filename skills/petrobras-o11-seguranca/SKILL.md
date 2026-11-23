---
name: petrobras-o11-seguranca
description: Gera o dossiê de segurança de uma aplicação Petrobras em OutSystems 11 sob demanda, no fim de sprint, na ida para produção, para preparar o DAST (Acunetix) ou quando o time de segurança pede a lista de URLs, APIs e integrações. Junta o registro do projeto com uma leitura somente leitura dos módulos pelo MCP do Service Studio, reconcilia as diferenças com a pessoa e escreve docs/petrobras/seguranca/dossie-AAAA-MM-DD.md. Use quando pedirem dossiê de segurança, preparar o DAST, lista para a SI, ou /petrobras-o11-seguranca.
---

# Dossiê de segurança de uma aplicação Petrobras

> **0.1.0, esqueleto.** As seções abaixo são a estrutura do desenho. A sonda (passo 3) ainda não foi provada num módulo
> real.

O dossiê é da aplicação. A postura de segurança do tenant, que a SI trata por relatório trimestral, fica fora.

## 1. Ler o projeto e o registro

Leia o `docs/petrobras/projeto.json` e todas as entradas de `docs/petrobras/registro/`.

## 2. Avisar a pessoa

Antes de ler os módulos, diga à pessoa:

- a leitura abre uma sessão de edição em cada módulo só para ler (a escrita do MCP é Beta), um módulo por vez, sem
  salvar nada;
- precisa do Service Studio aberto, do servidor MCP iniciado e da aprovação do token;
- não roda enquanto alguém edita o módulo nem durante uma demonstração.

## 3. A sonda

Leia cada módulo do `projeto.json` pela receita de throw-probe da `outsystems-mcp-pitfalls`
(`references/read-only-analysis.md`):

- REST consumido e exposto;
- SOAP consumido e exposto;
- telas e o acesso a elas;
- roles;
- propriedades de site: o nome e se é secreta, nunca o valor;
- timers.

> Os membros da Model API e o código da sonda entram pelo plano, depois de provados num módulo real.

## 4. Reconciliar

Compare pela chave do registro (`<modulo>/<tipo>/<elemento>`):

- **Confirmado:** está no módulo e no registro.
- **Só no módulo:** foi uma mudança manual. Entra no registro com `origem: sonda`, e a pessoa completa a finalidade e a
  classificação.
- **Só no registro:** a pessoa confirma se o elemento saiu, e a entrada passa a `removido`.

## 5. Escrever o dossiê

Use o `assets/dossie.template.md` e grave em `docs/petrobras/seguranca/dossie-AAAA-MM-DD.md`.

## 6. Não enviar nada

A pessoa encaminha o dossiê.
