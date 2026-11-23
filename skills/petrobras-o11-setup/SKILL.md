---
name: petrobras-o11-setup
description: Carregada pela petrobras-o11 quando um projeto Petrobras em OutSystems 11 ainda não tem docs/petrobras/projeto.json, ou quando a pessoa pede para reconfigurar ou migrar o projeto. Pergunta e grava a identidade do projeto (aplicações, código, convenção de nomes, módulos por camada, tema Petrobras, modelo de acesso, ambiente, pasta das skills e repositório de feedback), cria o registro vazio e acrescenta o bloco Petrobras ao AGENTS.md sem sobrescrever nada. Use também para "configurar o projeto Petrobras" ou "setup Petrobras".
---

# Configurar um projeto Petrobras em OutSystems 11

> **0.1.0, esqueleto.** As seções abaixo são a estrutura do desenho. O texto das perguntas e as convenções de nomes
> entram pelo plano, a partir do catálogo de regras.

Nunca sobrescreva um arquivo que o projeto já tem, nunca apague nada e não instale nada: a pessoa roda os comandos.

## 1. O kit primeiro

Se o `AGENTS.md` do projeto não tem as regras do o11-flow-kit, carregue a `o11-flow-setup` e termine o setup do kit
antes deste.

## 2. As perguntas

Uma por vez, cada uma com a sugestão e o porquê. As respostas vão para o `projeto.json`.

- **As aplicações:** para cada uma, o código, o nome, o tipo (web, mobile ou ambos) e o modelo de acesso (B2E, B2B ou
  B2C).
- **A convenção de nomes.** As fontes divergem: as notas de padrões pedem um prefixo curto e `_IS`, `_TH`, `_LIB`; os
  projetos reais usam o código do catálogo e `_Drv`, `_Th`. Mostre as duas e grave a que o projeto adota: o prefixo e a
  tabela de sufixos.
- **Os módulos** de cada aplicação, por camada.
- **O tema Petrobras** usado como base (provavelmente o NAFT), e se a pessoa o confirma.
- **O ambiente:** como reconhecer o DSV, a versão homologada do Service Studio e se o ambiente aceita propriedade de site
  secreta.
- **A pasta das skills** e o **repositório de feedback**.

## 3. O que escrever

- `docs/petrobras/projeto.json`, conforme `contrato/projeto.schema.json` da `petrobras-o11`. Um exemplo está em
  `assets/projeto.exemplo.json`.
- `docs/petrobras/registro/`, vazio.
- O bloco Petrobras no fim do `AGENTS.md`, a partir de `assets/agents-bloco.md`, com `<pastaSkills>` trocado pela pasta
  real. Se o `AGENTS.md` já tem o título desse bloco, deixe-o como está.

Leia cada arquivo de volta depois de escrever.

## 4. Migração de contrato

Quando o `versaoContrato` do projeto for diferente do da família, mostre o que muda e migre só com o sim da pessoa.

## 5. O relatório

Na língua da pessoa:

- a pasta tratada como raiz;
- o que foi criado, estendido ou deixado como estava;
- o que ficou a confirmar, como o tema e a propriedade secreta;
- o próximo passo: reiniciar o agente, para ele carregar o `AGENTS.md`.
