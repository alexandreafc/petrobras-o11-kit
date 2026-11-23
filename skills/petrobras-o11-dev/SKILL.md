---
name: petrobras-o11-dev
description: Carregada pela petrobras-o11 no trabalho do dia a dia de um projeto Petrobras em OutSystems 11 pelo MCP do Service Studio. Aplica as regras Petrobras (nomes, camadas, integrações, segurança, dados, visual, testes e publicação) a cada mudança, sugere os componentes internos antes de construir, anota no registro do projeto o que a segurança vai precisar, e trata as lições e o feedback para as skills. Use junto com a servicestudio-mcp-oml e a outsystems-mcp-pitfalls.
---

# O dia a dia de um projeto Petrobras em OutSystems 11

> **0.1.0, esqueleto.** As seções abaixo são a estrutura do desenho. As regras (`references/regras.md`) e os
> componentes (`references/componentes.md`) serão gerados do catálogo do repositório da família. Até lá, esta skill não
> está pronta para uso.

O escopo é a governança da plataforma, o bom uso dos componentes e as particularidades da Petrobras. Regra de negócio da
aplicação é da implementadora: não entre nela.

## 0. Antes de tudo

- O `docs/petrobras/projeto.json` existe. Se não existir, carregue a `petrobras-o11-setup`.
- Carregue a `servicestudio-mcp-oml` e a `outsystems-mcp-pitfalls`.
- Leia, no `projeto.json`, a aplicação e os módulos que a tarefa toca.

## 1. Antes de planejar

- Rode o `lessons.mjs pending`, como manda a regra 2 do kit. As entradas marcadas `not in any skill yet (petrobras)`
  estão entre as pendentes.
- Veja as regras da fase dev que valem para a tarefa.

## 2. As regras

A fonte é o `references/regras.md`, gerado do catálogo. Cada regra tem id, nível e origem. Ao aplicar uma regra
`recomendada`, diga que ela é recomendada e de onde veio.

## 3. Componentes Petrobras primeiro

Sugira o componente do `references/componentes.md` antes de construir um. A lista é provisória até chegar a oficial.
Numa tarefa sem componente na lista, mande consultar o Internal Forge antes de construir.

## 4. O registro

Toda integração, API exposta, tela, role, grupo, propriedade, credencial, timer ou base externa que você criar, mudar ou
remover entra no `docs/petrobras/registro/`, na mesma tarefa. Use o `registro.mjs` da pasta da `petrobras-o11`, ou, sem
Node, escreva à mão seguindo o esquema. Nunca escreva valor de segredo: a credencial entra pelo nome da variável no
Varconfig.

## 5. Publicação

Publique só no DSV, e só depois de a pessoa confirmar o ambiente nesta sessão. Módulos `LCUC_` e `_BDD` nunca saem do DSV
ou do TST pelo agente.

## 6. Quando um pedido viola uma regra

- **Regra obrigatória:** não escreva o código que a viola. Explique a regra, mostre o caminho que a cumpre e siga por
  ele. Se a pessoa insistir, siga só com uma exceção no registro (tipo `excecao`).
- **Regra recomendada:** aplique por padrão, e diga quando sair dela e por quê.
- **Código existente:** aponte a violação que já existia, mas só corrija se a pessoa pedir.

## 7. Lições e feedback

- **A lição:** vai para o log do kit com `lessons.mjs add`. Destino Petrobras: `scope: project` e
  `skill: not in any skill yet (petrobras)`.
- **O feedback:** mostre o texto exato do issue, gerado pelo `feedback.mjs`, a quem comanda a sessão. Peça autorização
  para aquela lição, e só com o sim abra o issue no repositório da família.
- **Subagentes:** não registram lição nem abrem issue. Eles relatam a lição à sessão que os chamou.

## 8. Review

Liste para o review humano o que só uma pessoa ou uma ferramenta da governança confere: Guardião, AIMentor, Discovery,
Acunetix, Test Manager e Varconfig.
