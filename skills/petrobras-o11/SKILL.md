---
name: petrobras-o11
description: Ponto de entrada da Petrobras para qualquer tarefa em OutSystems 11 num projeto Petrobras feita por um agente pelo MCP do Service Studio, como criar ou mudar telas, ações, entidades, integrações REST ou SOAP, roles, temas e testes BDD, configurar um projeto novo, ou preparar o dossiê de segurança, o DAST, o fim de sprint e a ida para produção. Decide qual skill da família carregar (setup, dev ou segurança), confere as versões da família, do Service Studio e do MCP, e diz como as regras Petrobras convivem com o o11-flow-kit e com a skill oficial. Carregue antes da servicestudio-mcp-oml e da outsystems-mcp-pitfalls sempre que o projeto tiver a pasta docs/petrobras ou o pedido falar da Petrobras, mesmo que a pessoa não cite esta skill.
---

# Petrobras em OutSystems 11: por onde começar

> **0.1.0, esqueleto.** Este arquivo segue o desenho da família (`docs/superpowers/specs/` no repositório
> `petrobras-o11-kit`), mas ainda não foi provado num projeto. Não use em projeto real antes da 1.0.

Esta skill só decide. Ela não traz regras: as regras ficam nas skills especializadas, e cada uma carrega só as suas.

## 1. Qual skill carregar

1. A raiz do projeto é o diretório de trabalho. Se for a pasta pessoal, ou uma pasta sem projeto, pare e pergunte onde
   está o projeto.
2. Sem `docs/petrobras/projeto.json`: carregue `petrobras-o11-setup`.
3. Se o `versaoContrato` do `projeto.json` for diferente do `versao.json` desta pasta: avise a pessoa e carregue
   `petrobras-o11-setup` para migrar, antes de qualquer outra coisa.
4. Pedido de dossiê de segurança, DAST, lista de URLs e integrações para a segurança, fim de sprint ou ida para
   produção: carregue `petrobras-o11-seguranca`.
5. Qualquer outro pedido: carregue `petrobras-o11-dev`.

| Skill | Para quê |
|---|---|
| `petrobras-o11-setup` | Configurar um projeto novo, ou reconfigurar e migrar |
| `petrobras-o11-dev` | O trabalho do dia a dia pelo MCP |
| `petrobras-o11-seguranca` | O dossiê de segurança, sob demanda |
| Reservadas: `-liberacao`, `-testes`, `-acessibilidade`, `-integracoes` | Ainda não existem. Diga isso à pessoa e siga com a `petrobras-o11-dev` |

## 2. Como carregar uma skill da família

- **No Claude Code:** pelo Skill tool, com o nome da skill.
- **Em qualquer host, o Copilot incluído:** leia `<pastaSkills>/<nome>/SKILL.md`, com a `pastaSkills` do
  `projeto.json`. Antes do setup, use a pasta onde está este arquivo: as skills da família ficam ao lado dela.

A `petrobras-o11-dev` e a `petrobras-o11-seguranca` também pedem a `servicestudio-mcp-oml` e a
`outsystems-mcp-pitfalls`.

## 3. Versões, uma vez por sessão

Confira e avise. Nunca instale nada.

- **A família:** o `versao.json` desta pasta contra a última versão publicada no repositório da família. Se houver uma
  nova, diga o comando de atualização (`npx skills update`).
- **O Service Studio:** no mínimo a 11.55.91 (o kit) e a versão em `ambiente.serviceStudioHomologado`. Se estiver atrás,
  a pessoa atualiza pelo portal da empresa. O auto-update é desaconselhado na Petrobras.
- **O MCP:** a versão que o servidor informa.

> A forma de ler a última versão publicada entra no plano.

## 4. Convivência com o kit e com a oficial

- A regra Petrobras vale no que ela diz. O `o11-flow-kit` (as sete regras do `AGENTS.md` e a `outsystems-mcp-pitfalls`)
  e a `servicestudio-mcp-oml` valem no como trabalhar com o MCP.
- Quando uma regra Petrobras contradiz o kit, siga a Petrobras e diga isso à pessoa. Os encontros conhecidos (testes,
  tema, validações, publicação) estão na `petrobras-o11-dev`.
- As lições vão para o log do kit (`docs/outsystems/lessons-log.md`). Num projeto Petrobras, compartilhar lição com o
  kit público fica desligado.
- O código é de quem o gerou e do RT que o aprova. O agente acelera, e o review humano continua.

## 5. O contrato

Os arquivos que as skills trocam no projeto estão descritos em `contrato/README.md`, ao lado deste arquivo.
