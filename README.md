# petrobras-o11-kit

A família de skills da Petrobras para desenvolver em **OutSystems 11** com um agente de IA, pelo MCP do Service Studio.
Ela fica por cima de três skills genéricas e não muda nenhuma delas:

- [`servicestudio-mcp-oml`](https://github.com/OutSystems/outsystems11-mcp/tree/main/servicestudio-mcp-oml), a skill
  oficial da OutSystems;
- `outsystems-mcp-pitfalls` e `o11-flow-setup`, do [o11-flow-kit](https://github.com/OutSystemsExperts/o11-flow-kit).

> **Estado: 0.1.0, esqueleto.** O repositório tem a estrutura, o contrato e os formatos. O conteúdo das skills (as
> regras, os scripts, a sonda) vem pelo plano. Não instale num projeto real antes da 1.0.

> **Uso interno.** Este repositório resume padrões internos da Petrobras. Nada daqui vai para o o11-flow-kit público nem
> para um issue público.

## A família

| Skill | Quando entra | O que faz |
|---|---|---|
| `petrobras-o11` | Toda tarefa OutSystems num projeto Petrobras | A orquestradora: decide qual skill carregar, confere as versões e diz como as regras Petrobras convivem com o kit |
| `petrobras-o11-setup` | Uma vez por projeto, ou para reconfigurar | Grava a identidade do projeto em `docs/petrobras/projeto.json` e acrescenta o bloco Petrobras ao `AGENTS.md` |
| `petrobras-o11-dev` | O dia a dia | Aplica as regras Petrobras, sugere os componentes internos, anota o registro, trata lições e feedback |
| `petrobras-o11-seguranca` | Sob demanda: fim de sprint, ida para produção, DAST | Junta o registro com uma leitura dos módulos e gera o dossiê de segurança |

Reservadas para depois: `-liberacao`, `-testes` (cobertura de testes), `-acessibilidade` e `-integracoes`. Uma skill
nova entra com uma pasta, uma linha na tabela da orquestradora e a declaração do que lê e escreve no contrato.

## Como as skills conversam

Só por arquivos no repositório do projeto, descritos em
[`skills/petrobras-o11/contrato/README.md`](skills/petrobras-o11/contrato/README.md):

- `docs/petrobras/projeto.json`: a identidade do projeto, escrita pela setup;
- `docs/petrobras/registro/`: um arquivo por integração, API, tela, role, credencial e outros elementos. A dev anota, e a
  segurança lê e reconcilia;
- `docs/outsystems/lessons-log.md`: o log de lições do kit, um só.

## As regras

A fonte única é [`catalogo/regras.md`](catalogo/regras.md). Cada regra tem id, nível (`obrigatória` ou `recomendada`) e
origem. Uma regra que só tem fonte inferida nunca é obrigatória. Quando chegar o documento base das skills ou um original
(as wikis de arquitetura, de papéis, de boas práticas), a regra muda de origem e de nível, e o id fica.

Os componentes internos ficam em [`catalogo/componentes.md`](catalogo/componentes.md), provisórios até chegar a lista
oficial.

## Lições e feedback

Cada projeto registra as suas lições no log do kit. Uma lição que vale para toda a Petrobras vira issue neste
repositório, mas só com o sim de quem comanda a sessão, e com o modelo
[`.github/ISSUE_TEMPLATE/licao.md`](.github/ISSUE_TEMPLATE/licao.md): os campos da lição, a regra afetada, as versões e as
evidências. Os mantenedores incorporam a lição aceita ao catálogo, como regra, e publicam uma versão nova.

## O repositório

| Caminho | O que é | Vai para o projeto |
|---|---|---|
| `skills/` | As quatro skills. O contrato e o `versao.json` ficam na `petrobras-o11` | sim |
| `catalogo/` | As regras e os componentes, fonte única | não |
| `avaliacao/` | A medição com e sem as skills, e o que falta provar na Petrobras | não |
| `docs/superpowers/specs/` | O desenho da família | não |
| `tests/` | Os testes do repositório | não |
| `.github/` | O modelo de issue de lição e o CI | não |

## Desenvolvimento

Com Node.js 18 ou mais novo, na raiz:

```
node --test tests/estrutura.test.mjs
```

O desenho está em
[`docs/superpowers/specs/2026-11-23-petrobras-o11-kit-design.md`](docs/superpowers/specs/2026-11-23-petrobras-o11-kit-design.md).

## Instalação (a partir da 1.0)

Num projeto que já tem o o11-flow-kit configurado:

```
npx skills add alexandreafc/petrobras-o11-kit
```

O repositório é privado: o comando precisa de acesso git a ele. Depois, peça ao agente para configurar o projeto
Petrobras.

Quando o repositório for para o GitHub da Petrobras, como pedem as diretrizes da Arquitetura da TIC, o dono muda em todo
lugar que cita o endereço. O teste de estrutura confere que nenhum ficou para trás.
