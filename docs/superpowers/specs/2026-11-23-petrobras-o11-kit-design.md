# Família de skills Petrobras para OutSystems 11: desenho

- **Data:** 2026-11-23
- **Situação:** rascunho. A estrutura inicial do repositório (0.1.0) foi criada a partir dele em 23/11, a pedido do
  Alexandre. O conteúdo das skills vem pelo plano.
- **Repositório:** `petrobras-o11-kit`, privado. Este documento nasce nele, fora do `o11-flow-kit` público.
- **Fontes:**
  - as 26 notas de padrões em `~/Downloads/Petrobras_OutSystems/` (base inicial das regras);
  - os fatos técnicos do engagement Petrobras: as reuniões com a TIC de 28/10 (a skill Petrobras) e de 04/11, a
    comunicação de ambientes de 14/07 e a avaliação arquitetural do SIGEM feita pela Sys Manager. O catálogo cita essas
    fontes primárias, nunca o caminho de um arquivo pessoal;
  - o `o11-flow-kit` (`o11-flow-setup`, `outsystems-mcp-pitfalls`);
  - a skill oficial `servicestudio-mcp-oml`.

## 1. Intenção

A Petrobras quer que todo código escrito por um agente no OutSystems 11, pelo MCP do Service Studio, siga os padrões da
casa: visual, arquitetura, segurança, nomes, testes e entrega. O agente já trabalha com três skills genéricas:

- a oficial `servicestudio-mcp-oml`, com o contrato da Model API;
- a `outsystems-mcp-pitfalls`, com as armadilhas já pagas;
- a `o11-flow-setup`, com o fluxo de nove passos e as sete regras.

Falta a camada do cliente. Na reunião de 28/10 a TIC pediu uma skill Petrobras que faça o agente sugerir os componentes
internos, usar a identidade visual Petrobras e ter testes automatizados. Pelo combinado, ela deve ficar no GitHub da
Petrobras e funcionar com qualquer agente, Copilot ou outro. O agente deve ser "uma espécie de guardião" da governança,
sem entrar em regra de negócio.

Três exigências dão forma ao desenho:

1. **Ciclos de vida separados.** O `o11-flow-kit` é genérico, público e serve a vários clientes. O que é Petrobras vive
   só no repositório da Petrobras, com versão própria, por cima do kit, sem mudá-lo.
2. **Contexto enxuto.** O que só serve para configurar um projeto (tema, nomes de módulo, modelo de acesso) vira
   desperdício depois. Por isso há uma família de skills: uma orquestradora carrega só a especializada que a tarefa pede.
3. **Melhoria contínua.** Cada projeto registra as suas lições. O que valer para toda a Petrobras volta para as skills
   como issue no repositório da família, com autorização de quem comanda a sessão.

## 2. Objetivos, não objetivos, anti-objetivos

### Objetivos

- **G1. Setup.** Uma skill configura um projeto Petrobras novo e grava a identidade dele num arquivo que as outras leem.
- **G2. Dia a dia.** Uma skill aplica as regras Petrobras a cada mudança feita pelo MCP, junto com a oficial e a
  pitfalls. Também anota no registro do projeto tudo o que a segurança vai precisar.
- **G3. Segurança.** Uma skill chamada sob demanda (fim de sprint, ida para produção) junta o registro com uma leitura dos
  módulos e gera o dossiê para o time de segurança.
- **G4. Lições e feedback.** As lições de cada projeto vão para o log do kit. O feedback para as skills vira issue no
  repositório da família, com o texto aprovado pela pessoa antes do envio.
- **G5. Extensível.** Uma skill nova entra sem reescrever as outras: uma pasta, uma linha na tabela da orquestradora e a
  declaração do que ela lê e escreve.
- **G6. Origem de cada regra.** Toda regra diz de onde veio e se é obrigatória ou recomendada. Assim ela é trocada pela
  regra oficial quando os originais e o documento base chegarem.
- **G7. Efeito medido.** O efeito da família é medido como combinado em 28/10, com e sem as skills:
  - taxa de acerto das regras;
  - se o componente Petrobras foi o escolhido.

  A medição se repete a cada versão.

### Não objetivos

- **Substituir as ferramentas da governança:** AIMentor, Guardião, Discovery, Acunetix, Test Manager, LifeTime,
  Varconfig. As skills preparam o trabalho e lembram o que cada ferramenta confere, mas não as executam nem dão parecer por
  elas.
- **Fazer as ações humanas da jornada de liberação:** deploy fora do DSV, chamado para a operação, cadastro no Varconfig,
  autorização do gestor.
- **Regra de negócio das aplicações.** Ela é das implementadoras.
- **Instalar o Service Studio.** A Petrobras distribui versões homologadas pelo portal da empresa, nos dias 15 e 30. A
  skill só confere a versão e avisa.
- **Nesta entrega, as skills de liberação, cobertura de testes, acessibilidade e integrações.** Elas ganham lugar
  reservado na tabela de roteamento e no registro.
- **Mudar o `o11-flow-kit`.**

### Anti-objetivos (é falha, mesmo que funcione)

- Qualquer conteúdo Petrobras no kit público ou num issue público.
- Valor de credencial, token, connection string ou dado pessoal em registro, log, issue ou dossiê.
- Conteúdo de setup carregado no dia a dia.
- Regra inferida apresentada como obrigatória.
- O agente publicando fora do DSV ou contornando um portão humano.
- Um dossiê que dá a entender que está completo quando há mudança manual que ninguém conferiu.
- O agente tratado como responsável pelo código. Pela regra da TIC, o código é de quem o gerou e do RT que o aprova; a
  skill não dispensa o review humano.

## 3. Restrições

### Plataforma e MCP

- OutSystems 11 Reactive, web e mobile (PWA).
- No MCP do Service Studio, a leitura está em GA e a escrita em Beta. O agente trabalha num módulo por vez, e o Service
  Studio executa uma operação de cada vez.
- O MCP roda na máquina do desenvolvedor e vem com o Service Studio. Na Petrobras ele chega pela versão homologada do
  portal, e o auto-update é desaconselhado.

### Agente

- O agente oficial da Petrobras é o **GitHub Copilot** (reunião de 04/11). Então o Copilot é o host a provar primeiro;
  o Claude Code é o segundo.
- O kit está verificado só no Claude Code. Para o Copilot, vale a documentação: lê `AGENTS.md` e lê skills de
  `.github/skills`, `.claude/skills` e `.agents/skills`.
- No Claude Code, `disable-model-invocation: true` impede o modelo de carregar a skill (documentação do Claude Code,
  "Control who invokes a skill"). Por isso as especializadas não usam esse campo.

### O kit, como ele é hoje

- `o11-flow-setup` escreve `AGENTS.md` (as sete regras), `CLAUDE.md` (`@AGENTS.md`) e `docs/outsystems/lessons-log.md`,
  sem sobrescrever nada.
- `outsystems-mcp-pitfalls` traz `scripts/lessons.mjs`:
  - `scope` aceita só `generic` ou `project`;
  - há 16 áreas fixas;
  - o campo `skill` começa por um status e aceita texto livre depois;
  - `share` prepara um issue público no repositório do kit.
- A receita de leitura de um módulo sem salvar nada, por throw-probe, está em `references/read-only-analysis.md` da
  pitfalls.

### Fontes

- As notas são resumo de segunda mão. O inventário delas diz que R01, R02, R04, R08 e R10 não foram lidos, e R03, R05 e
  R07 só em parte. Várias regras estão marcadas "⚠️ conhecimento consolidado, sem fonte direta". Alguns trechos vêm de
  Traditional Web (Preparation, variável de sessão) e não existem em Reactive.
- **Os nomes divergem entre as fontes.** As notas dão prefixo de 4 caracteres (`LEX`) e sufixos `_IS`, `_TH`, `_LIB`.
  Os projetos reais usam outro padrão:
  - prefixo do código do catálogo, como `A17596_Sigem_Documento_2_CS`;
  - e a avaliação arquitetural do SIGEM pede `_Drv` para Foundation e `_Th` para tema.
- **O documento base das skills ainda vai chegar.** O time de apoio e a Arquitetura da TIC estão preparando um documento
  base, "semelhante a um PRD", que vai orientar as skills (reunião de 04/11). Quando chegar, ele passa a ser a fonte
  principal do catálogo.

### Scripts e confidencialidade

- **Scripts:** Node.js 18 ou mais novo, sem dependências, como o `lessons.mjs`.
- **Confidencialidade:** as fontes trazem dado interno: contratos, mesas, endereços e pessoas. O catálogo leva só a regra
  técnica e a origem dela, sem pessoas nem parceiros.

## 4. Abordagens consideradas

### Onde moram as regras

| | Abordagem | Troca | Decisão |
|---|---|---|---|
| A | Só texto: regras nas skills, cumpridas pela disciplina do agente | Rápida; a violação que o agente não percebe passa | Base do dia a dia |
| B | Texto mais conferência por máquina, com uma leitura somente leitura dos módulos | Pega o que o agente não viu; a sonda precisa ser validada num módulo real | Só na segurança, sob demanda |
| C | Motor genérico de "padrões de cliente" dentro do kit, com a Petrobras como pacote de dados | Melhor quando houver um segundo cliente; hoje generaliza de um caso só e prende a Petrobras à versão do kit | Descartada agora; o catálogo nasce como dados, para permitir depois |

### Quem preenche o registro do projeto

| | Abordagem | Decisão |
|---|---|---|
| 1 | O agente anota enquanto trabalha | **Escolhida para a dev** (decisão do Alexandre) |
| 2 | Uma sonda lê os módulos o tempo todo e o agente só complementa | Descartada para a dev. **A segurança faz a leitura só quando é chamada** (decisão do Alexandre) |

### Formato da família

| | Abordagem | Decisão |
|---|---|---|
| a | Skills separadas, uma por especialidade, carregadas pela orquestradora | **Escolhida** (pedido do Alexandre: uma orquestradora que carrega skills especializadas) |
| b | Uma skill só, com um guia por especialidade que a orquestradora lê | Considerada. Põe uma descrição só no contexto, mas perde o comando próprio de cada especialidade e o encaixe de skills mantidas por outras pessoas |

## 5. A arquitetura

### 5.1 As skills

| Skill | Quando carrega | Lê | Escreve | Carrega junto |
|---|---|---|---|---|
| `petrobras-o11` (orquestradora) | Qualquer tarefa OutSystems num projeto Petrobras | `docs/petrobras/projeto.json` (se existe e de que versão) | nada | a especializada da tarefa |
| `petrobras-o11-setup` | Projeto sem `projeto.json`, ou pedido de reconfigurar | `AGENTS.md` do projeto, as referências da própria skill | `projeto.json`, `registro/` vazio, bloco Petrobras no `AGENTS.md` | `o11-flow-setup`, se o kit ainda não estiver configurado |
| `petrobras-o11-dev` | O trabalho do dia a dia pelo MCP | `projeto.json`, as regras da dev, o log de lições | `registro/`, entradas no log, issues de feedback | `servicestudio-mcp-oml`, `outsystems-mcp-pitfalls` |
| `petrobras-o11-seguranca` | Sob demanda: fim de sprint, ida para produção, "dossiê de segurança", "preparar o DAST" | `projeto.json`, `registro/`, os módulos (pela sonda) | o dossiê e a reconciliação do `registro/` | `servicestudio-mcp-oml`, `outsystems-mcp-pitfalls` |
| reservadas: `-liberacao`, `-testes`, `-acessibilidade`, `-integracoes` | futuras | declaram ao entrar | declaram ao entrar | |

Sobre as reservadas:

- **`-testes`** é o lugar da skill de cobertura de testes que o Alexandre já desenvolve. Ela vê se os testes BDD são
  "fakes" e mede a cobertura das actions privadas.
- **`-acessibilidade`** gera o parecer de acessibilidade do rito (reunião de 04/11).
- Se uma delas for genérica, fica fora da família e a orquestradora só encaminha para ela.

### 5.2 Roteamento e versões

A orquestradora é a única com descrição ampla: "qualquer tarefa OutSystems 11 num projeto Petrobras". O corpo dela é
curto: a tabela acima, a ordem de decisão, a conferência de versões e as regras de convivência com o kit (5.6).

**Ordem de decisão:**

1. Achar a raiz do projeto pela mesma regra da `o11-flow-setup`: o diretório de trabalho. Parar se for a pasta pessoal
   ou uma pasta sem projeto.
2. Sem `docs/petrobras/projeto.json`, carregar `petrobras-o11-setup`.
3. Pedido de dossiê de segurança, DAST, fim de sprint ou ida para produção: carregar `petrobras-o11-seguranca`.
4. Qualquer outro pedido: carregar `petrobras-o11-dev`.
5. Se a versão de contrato do `projeto.json` for diferente da instalada, avisar e seguir a regra de migração (5.7) antes
   de tudo.

**Versões, uma vez por sessão, só para avisar:** a orquestradora confere três coisas e nunca instala nada.

- **A versão da família:** a instalada contra a última publicada no repositório. Se houver nova, diz o comando de
  atualização.
- **A versão do Service Studio:** contra o mínimo do kit (11.55.91) e a versão homologada que o `projeto.json` registra.
  Se estiver atrás, manda atualizar pelo portal da empresa.
- **A versão do MCP:** a que o servidor informa.

**Como carregar uma especializada:**

- **Claude Code:** pelo Skill tool.
- **Qualquer host:** lendo `<pasta das skills>/<nome>/SKILL.md`. A setup grava essa pasta no `projeto.json` e no bloco do
  `AGENTS.md`. Esse caminho por arquivo é o que vale no Copilot.

As especializadas têm descrição estreita, escrita para a orquestradora. Cada uma confere sozinha a própria pré-condição:
o `projeto.json` existe e o kit está configurado. Se o host carregar uma delas direto, nada quebra.

### 5.3 O contrato no projeto

Os arquivos abaixo são a única interface entre as skills. Ficam no repositório do projeto e são versionados com ele.

#### `docs/petrobras/projeto.json`

A setup escreve e todas as skills leem. Campos mínimos:

- **Versões:** `versaoContrato` e `versaoSkills` (as que configuraram o projeto).
- **Aplicações** (`aplicacoes`): uma lista desde a v1, porque um repositório de fábrica pode ter mais de uma aplicação
  de negócio. Para cada aplicação:
  - `codigo` e `nome`;
  - `prefixoModulos`, o prefixo que ela usa de fato, já que as fontes divergem (seção 3);
  - `nomeParaRoles`, quando o código começa com dígito, porque role não pode começar com número;
  - `tipo` (`web`, `mobile` ou `ambos`) e `modeloAcesso` (`B2E`, `B2B` ou `B2C`);
  - `tema`: o módulo e a aplicação do tema Petrobras usado como base (provavelmente o NAFT), e o campo `confirmado`,
    falso enquanto a pessoa não confirmar;
  - `modulos`: o nome, a camada (`foundation`, `core`, `end-user`, `testes`) e o sufixo de cada módulo.
- **Convenção de nomes** (`sufixos`): a tabela de sufixos por camada que o projeto adota.
- **Ambiente** (`ambiente`):
  - `desenvolvimento`: como reconhecer o DSV, para o agente confirmar antes de publicar;
  - `serviceStudioHomologado`: a versão homologada vigente;
  - `propriedadeSecretaDisponivel`: `sim`, `nao` ou `nao-conferido`, se o ambiente aceita propriedade de site secreta
    (`IsSecret`). A pitfalls registra um ambiente que a bloqueia na publicação. A setup pergunta, ou confere num módulo de
    cópia se a pessoa autorizar.
- **Pasta das skills** (`pastaSkills`): onde o host instalou a família.
- **Feedback** (`feedback`):
  - o repositório dos issues (`owner/nome` e host, para o caso de GitHub Enterprise);
  - `compartilharComKit: false`.

#### `docs/petrobras/registro/`

A dev alimenta, a segurança lê e reconcilia, e as skills futuras declaram o que usam.

- **Um arquivo JSON por elemento,** em `docs/petrobras/registro/<modulo>/<tipo>/<elemento>.json`. O caminho é a chave
  estável. Duas pessoas mexendo em elementos diferentes não geram conflito no merge.
- **Tipos iniciais:** `rest-consumida`, `soap-consumido`, `rest-exposta`, `soap-exposto`, `base-externa`, `tela`, `role`,
  `grupo`, `propriedade`, `credencial`, `timer` e `excecao` (a exceção a uma regra obrigatória, seção 5.6).
- **Campos comuns:** `tipo`, `modulo`, `elemento`, `finalidade`, `origem` (`agente` ou `sonda`), `estado` (`ativo` ou
  `removido`) e `atualizadoEm`.
- **Campos por tipo,** por exemplo:
  - integrações: a URL base e a autenticação;
  - APIs expostas: o endpoint e a autenticação;
  - telas: acesso anônimo ou as roles;
  - credenciais: o nome da variável no Varconfig;
  - e, quando couber, a classificação do dado trafegado.
- **Nunca guarda valor de segredo.** Uma credencial entra pelo nome da variável no Varconfig.
- **Muda pelo script `registro.mjs`:** incluir ou atualizar, remover, conferir e listar. O script valida a entrada e
  recusa o que parece segredo. Sem Node, a entrada é escrita à mão, seguindo o esquema, e o `check` confere quando houver
  Node.
- **Esquema na família:** os tipos e os campos ficam num esquema no repositório da família. O esquema também diz quem
  produz e quem consome cada tipo. Uma skill nova acrescenta tipos numa versão menor.

#### Os outros arquivos

- **`docs/outsystems/lessons-log.md`:** o log do kit, um só (5.5).
- **`docs/petrobras/seguranca/dossie-AAAA-MM-DD.md`:** a saída da segurança (5.4).
- **`docs/petrobras/feedback-enviado.json`:** que lição virou qual issue, para não abrir o mesmo duas vezes.

### 5.4 A skill de segurança, passo a passo

1. **Lê** o `projeto.json` e o `registro/`.
2. **Avisa a pessoa** antes de ler os módulos:
   - abre uma sessão de edição em cada módulo só para ler (a escrita do MCP é Beta), um módulo por vez, sem salvar nada;
   - precisa do Service Studio aberto, do servidor MCP iniciado e da aprovação do token;
   - não roda enquanto alguém edita o módulo nem durante uma demonstração.
3. **Sonda** cada módulo do `projeto.json`, pela receita de throw-probe da pitfalls (`references/read-only-analysis.md`).
   Lê:
   - os serviços REST consumidos e expostos: `IRestService.BaseURL`, `URL` e `Authentication`; `IRestServiceAction.URL`;
   - os clientes e serviços SOAP: `ISOAPClient.WSDL` e `IntegratedAuthentication`;
   - as telas: as roles e, no mobile, o acesso anônimo;
   - as roles;
   - as propriedades de site: o nome e `IsSecret`, nunca o valor;
   - os timers e o que mais o esquema pedir.

   Esses membros existem na Model API (`docs/*.Generated.cs` da oficial). O código da sonda é validado num módulo real
   antes de valer.
4. **Reconcilia** pela chave estável, em três listas:
   - **confirmado:** está nos dois;
   - **só na sonda:** mudança manual. Entra no registro com `origem: sonda`, e a pessoa completa a finalidade e a
     classificação;
   - **só no registro:** a pessoa confirma se o elemento saiu, e a entrada passa a `removido`.
5. **Gera o dossiê,** em seções fixas:
   - a identidade da aplicação e o modelo de acesso;
   - as telas, com a URL e quem acessa;
   - as APIs expostas, com a autenticação;
   - as integrações consumidas, com destino, protocolo, autenticação, TLS e variável do Varconfig;
   - as bases externas;
   - as roles e os grupos;
   - as propriedades secretas (só os nomes);
   - o que a sonda apontou contra as regras: tela anônima, API sem autenticação, endpoint sem HTTPS, segredo fora de
     propriedade secreta;
   - as pendências: divergências e campos em branco;
   - o que só uma pessoa confere, com quem confere cada item: cadastro no Acunetix, AIMentor de segurança, conectividade
     com a rede interna.
6. **Não envia nada.** A pessoa encaminha o dossiê.

Escopo: o dossiê é da aplicação. A postura de segurança do tenant, que a SI trata por relatório trimestral, fica fora.
Enquanto o modelo de documento do time de segurança não chegar, o dossiê é Markdown com as seções acima. Quando chegar,
só o passo 5 muda.

### 5.5 Lições e feedback

#### Onde fica a lição

No log do kit, escrito por `lessons.mjs add`, como em qualquer projeto do kit. O destino da lição sai de dois campos que
o kit já tem, sem mudar o kit:

| Destino | `scope` | `skill` |
|---|---|---|
| Só este projeto | `project` | um status do kit, sem marca |
| Skills Petrobras | `project` | `not in any skill yet (petrobras)`; depois de incorporada, `new in the skill (petrobras-o11-<skill>, <id da regra>)` |
| Kit genérico | `generic` | como no kit |

#### Feedback para as skills Petrobras

Logo depois do `add` de uma lição com destino Petrobras, a dev segue quatro passos:

1. **Monta o issue** com `feedback.mjs` e mostra o texto exato a quem comanda a sessão.
2. **Pede autorização para aquela lição.** Um sim não vale para a próxima, e um não encerra o assunto daquela lição.
3. **Com o sim, o script abre o issue** com `gh issue create`, depois de duas conferências:
   - o repositório de feedback é privado ou interno (`gh repo view --json visibility`); se não for, recusa;
   - o texto passa pelos filtros de segredo e de dado pessoal.

   Sem o `gh`, o script imprime um link pré-preenchido para o repositório da família, como o `share` do kit, e a pessoa
   envia.
4. **Grava o número do issue** em `feedback-enviado.json`.

Os subagentes não fazem nada disso. Como no kit, eles relatam a lição (sintoma, causa, solução, custo) à sessão que os
chamou.

#### O formato do issue

O modelo fica em `.github/ISSUE_TEMPLATE/licao.md` no repositório da família. O título é `Lição: <título>` e o rótulo é
`licao`. Campos:

- **Área:** uma das 16 do kit.
- **Regra afetada:** o id da regra, ou "nenhuma, regra nova".
- **Versões:** das skills Petrobras, do kit, da oficial e do Service Studio.
- **Sintoma, Causa, Resolução e Custo:** os campos da lição.
- **Evidências:**
  - onde: o módulo e o elemento;
  - a saída da ferramenta que mostra o problema, recortada;
  - o que a skill dizia e o que era o certo;
  - para regra inferida, a fonte oficial que a confirma ou a contradiz, quando houver.
- **Proposta:** o que mudar na skill.

**O que nunca entra:** valor de credencial, token, connection string, dado pessoal (nome, e-mail, chave de pessoa) e
registro de dado de negócio. O script recusa os formatos que reconhece. O resto depende da leitura da pessoa antes do sim.

#### Kit público

Em projeto Petrobras, o compartilhamento de lição com o kit público fica desligado: o bloco Petrobras do `AGENTS.md`
substitui esse trecho da regra 2 do kit. Só acontece se a pessoa pedir, e sempre na versão generalizada que o kit exige.

#### Fechar o ciclo

Os mantenedores da família avaliam os issues. Uma lição aceita vira regra do catálogo (5.6), com origem "lição, issue #N",
e sai numa versão nova. Os projetos a recebem com `npx skills update`.

### 5.6 O catálogo de regras

#### Formato

A fonte única é `regras/catalogo.md`, no repositório da família. Cada regra tem:

- um id `PB-<TEMA>-NNN`, nunca reaproveitado;
- o texto da regra;
- o nível: `obrigatória` ou `recomendada`;
- a origem, que pode ser:
  - a nota e a seção, com a fonte que a nota cita;
  - "inferida", quando a nota marca ⚠️;
  - o arquivo do engagement;
  - ou "lição, issue #N";
- quem confere: o agente, ou uma ferramenta ou papel (Guardião, AIMentor, Discovery, Acunetix, Test Manager, RT);
- a skill dona e a fase: setup, dev, segurança ou liberação.

#### Temas iniciais

- **NOM:** nomes
- **ARQ:** camadas e dependências
- **INT:** integrações
- **SEG:** autenticação, autorização e segredos
- **DAD:** dados e desempenho
- **UI:** visual
- **TST:** testes
- **ENT:** ambientes e entrega

#### Regras de nível e manutenção

- **Nível pela origem:**
  - com fonte direta na CoI: `obrigatória`;
  - inferida ou do engagement: `recomendada`, e a skill avisa isso ao aplicá-la.
- **Trecho de Traditional Web** é adaptado para Reactive e marcado como adaptado:
  - Preparation vira data action e `OnInitialize`;
  - variável de sessão vira variável de cliente ou parâmetro de tela.
- **Nomes, enquanto as fontes divergirem:** as regras NOM levam a marca "fontes divergem". A setup mostra as duas
  convenções e grava a que o projeto adota (`prefixoModulos`, `sufixos`). A dev aplica a convenção gravada.
- **Cada skill recebe só as suas regras.** Um script gera o `references/regras.md` de cada skill a partir do catálogo,
  filtrado pela skill dona. Um teste falha se o arquivo gerado estiver desatualizado.
- **Chegou um original ou o documento base:** muda a origem, ajusta o nível e o texto, gera de novo e sobe a versão. O id
  não muda.

#### O catálogo de componentes

A lista oficial dos componentes internos existe (Alexandre, 23/11), mas ainda não temos acesso a ela.

- **Enquanto isso:** `catalogo/componentes.md` começa com os componentes que as notas e o engagement citam, todos
  marcados `provisório`. Quando a lista oficial chegar, ela substitui essa lista inicial.
- **Uso pela dev:** a `petrobras-o11-dev` sugere o componente da lista. Numa tarefa sem componente na lista, ela manda
  consultar o Internal Forge antes de construir.
- **Uso pela medição:** a lista é o gabarito de "componente Petrobras escolhido" (G7).
- **Por que uma lista:** o MCP não serve para isso. O `listApps` só mostra o módulo aberto e o que ele já referencia, e
  não há busca no Forge nem no ambiente.
- **Geração:** como as regras, a lista é gerada para o `references/` da skill que a usa.

#### Quando um pedido ou um código existente viola uma regra

Decisão minha, para conferir:

- **Regra obrigatória:** o agente não escreve o código que a viola. Ele explica a regra, mostra o caminho que a cumpre e
  segue por esse caminho. Se a pessoa insistir, ele só segue com uma exceção registrada (tipo `excecao` no registro: a
  regra, o elemento, o motivo dado e o papel de quem pediu). A exceção aparece no dossiê e no review. Nunca há exceção
  silenciosa, porque contornar o controle sem deixar rastro é justamente o problema que a governança aponta nos
  thresholds do Guardião.
- **Regra recomendada:** o agente a aplica por padrão e diz quando sai dela e por quê.
- **Código existente:** as regras valem para o que o agente cria ou muda. Uma violação que já existia é apontada, mas só
  é corrigida se a pessoa pedir.

#### Onde a regra Petrobras e o kit se encontram

São decisões minhas, para conferir.

- **Testes.**
  - O módulo de testes do fluxo do kit passa a ser o `<COD>_<MODULO>_BDD`.
  - Os testes seguem os nomes `Test_<ação>_<cenário>` e a estrutura Given / When / Then / Teardown, com mock para REST e
    SOAP.
  - O teste primeiro, contra as assinaturas, continua.
  - A meta é a da Petrobras: 90% das Actions e dos ServiceAPIMethod.
  - Gerar componentes do BDD Framework pela Model API não está provado. É o primeiro experimento do plano. Se não der, os
    testes são server actions no módulo `_BDD`, na mesma estrutura, rodadas pelo runner do kit, e o registro no Test
    Manager fica com uma pessoa.
- **Validações.** As actions de validação devolvem `IsSucesso` e `Mensagem`. Erro inesperado continua sendo exceção, como
  na pitfalls.
- **Visual.**
  - O tema do módulo de tela tem como `BaseTheme` o tema Petrobras do `projeto.json` (`ITheme.BaseTheme` existe na Model
    API).
  - Não se redefine token do tema-base. CSS próprio só para exceção, no tema do próprio módulo.
  - Componentes do Internal Forge vêm antes de componente feito à mão.
  - As referências ao OutSystems UI e ao NAFT ficam na versão vigente: componente desatualizado já quebrou uma aplicação,
    segundo a reunião de 04/11.
  - Nível `recomendada` até o guia visual chegar.
- **Segredos.** O valor de um segredo fica sempre no Varconfig, nunca no código nem no módulo. Quando
  `propriedadeSecretaDisponivel` é `sim`, ele fica numa propriedade de site secreta. Nos outros casos, a propriedade é
  criada sem valor e marcada como confidencial no registro, e o valor entra pelo Varconfig.
- **Entidades de sistema.** O código não usa as entidades `System` direto: o acesso foi bloqueado, e o substituto
  homologado é a entidade `PSys` e os componentes autorizados (`knowledge/ambientes.md`). Nível `recomendada`, a confirmar
  no documento base.
- **Publicação.**
  - O agente publica só no DSV, e só depois de a pessoa confirmar o ambiente na sessão.
  - Módulos `LCUC_` e `_BDD` nunca saem do DSV ou do TST pelo agente.

### 5.7 Instalação, configuração e versões

- **Pré-requisitos:** os mesmos do README do kit: o kit instalado e configurado (`/o11-flow-setup`), a skill oficial e o
  Superpowers.
- **Projeto:** um repositório git compartilhado pelo time, como o kit já pressupõe (os scripts de geração ficam em git).
  Se cada pessoa trabalhar numa pasta local, o registro diverge entre elas, e quem reconcilia é a sonda da segurança.
- **Ferramentas na máquina:** Node 18 ou mais novo e o `gh` são opcionais, e cada um tem um caminho manual (5.3 e 5.5).
  O acesso ao github.com e ao npm para instalar o kit, a oficial e esta família segue o README do kit, com a cópia das
  pastas como alternativa.
- **Instalação:** `npx skills add alexandreafc/petrobras-o11-kit` no projeto (o endereço de hoje, que muda quando o
  repositório for para o GitHub da Petrobras), com acesso git ao repositório e o agente
  escolhido (`-a github-copilot` ou `-a claude-code`). Sem Node, o caminho é copiar as pastas, como no kit.
- **Configuração.** A setup:
  - pergunta e grava o `projeto.json`;
  - cria o `registro/` vazio;
  - acrescenta ao `AGENTS.md`, sem sobrescrever nada (mesma regra da `o11-flow-setup`), o bloco Petrobras.
- **O bloco Petrobras do `AGENTS.md`:**
  - carregar `petrobras-o11` antes de tudo, pelo caminho gravado;
  - a regra Petrobras vale no que ela diz, e o kit vale no como trabalhar com o MCP;
  - publicação só no DSV;
  - o dever de anotar o registro;
  - o kit público desligado;
  - a responsabilidade pelo código é de quem o gerou e do RT.
- **Versões:** uma versão para a família inteira, em SemVer, com CHANGELOG. Uma mudança no contrato de projeto sobe a
  versão maior, e a setup migra os arquivos do projeto quando a pessoa pedir.

### 5.8 Testes e medição

#### Testes do repositório

Como no kit: `node:test` para o `registro.mjs`, o `feedback.mjs` e o gerador de regras. O catálogo também tem testes:

- os ids são únicos;
- toda regra tem nível e origem;
- todo id citado numa skill existe;
- os `references/regras.md` gerados estão em dia;
- os comandos que os Markdown mostram funcionam;
- nenhum arquivo do repositório tem formato de segredo.

O CI roda no próprio repositório.

#### Medição do efeito (G7)

O método é o de 28/10:

- **Tarefas fixas:** um conjunto de tarefas típicas, como criar uma tela de lista, consumir uma API REST e criar uma
  role com validação.
- **Com e sem a família:** cada tarefa é feita num módulo de cópia duas vezes.
- **Nota por critério:**
  - regras respeitadas;
  - componente Petrobras escolhido;
  - nomes corretos;
  - registro completo.

Os resultados ficam no repositório, por versão. Uma versão nova não pode piorar a nota.

### 5.9 O repositório

| Caminho | O que é | Instalado no projeto |
|---|---|---|
| `skills/petrobras-o11/` | A orquestradora, com o `versao.json` e o `contrato/` (esquemas do `projeto.json` e do registro). Depois, também o `scripts/registro.mjs` | sim |
| `skills/petrobras-o11-setup/` | A setup, com o `assets/` (bloco do `AGENTS.md` e exemplo de `projeto.json`) | sim |
| `skills/petrobras-o11-dev/` | A dev. Depois, o `references/` gerado e o `scripts/feedback.mjs` | sim |
| `skills/petrobras-o11-seguranca/` | A segurança, com o `assets/` (modelo do dossiê). Depois, o `references/` gerado | sim |
| `catalogo/` | A fonte única das regras (`regras.md`) e dos componentes (`componentes.md`) | não |
| `avaliacao/` | A medição (G7) e a lista do que falta provar na Petrobras | não |
| `tools/` | Depois, o gerador do `references/` de cada skill | não |
| `tests/` | Os testes do repositório | não |
| `.github/` | O modelo de issue de lição e o CI | não |

O instalador copia só as pastas de `skills/`. Por isso tudo o que um projeto usa (esquemas, scripts, referências) mora
dentro de uma delas.

## 6. O que fica para quem constrói

- Os esquemas JSON exatos, a interface dos scripts, o código da sonda e os nomes de arquivo dentro de cada skill.
- O texto de cada regra, extraído das 26 notas e dos fatos técnicos do engagement, com a origem e o nível.
- **O que dá para provar agora.** Por enquanto não temos o Copilot da Petrobras nem um DSV da Petrobras (Alexandre,
  23/11). A primeira versão vale como provada no Claude Code e no ambiente OutSystems do Alexandre:
  - a sonda de segurança num módulo real;
  - o BDD Framework pela Model API, se o componente estiver no ambiente.

  O resto fica em `avaliacao/conferencia-petrobras.md`, como itens a provar na Petrobras:
  - a orquestradora no Copilot;
  - o Copilot com o MCP local;
  - o `BaseTheme` apontando para o tema Petrobras;
  - o `IsSecret` no DSV;
  - a instalação e os issues no GitHub da Petrobras.
- O conjunto de tarefas da medição e a forma de pontuar.
- A ordem de entrega dentro da primeira versão (orquestradora, setup, dev, segurança).

## 7. Premissas e pontos a confirmar

### Decisões minhas, para conferir

- **Repositório:** `petrobras-o11-kit`, construído localmente. O remoto definitivo segue as diretrizes da Arquitetura da
  TIC para guardar skills, no GitHub da Petrobras. Os issues saem por `gh`, para o repositório que o `projeto.json`
  indica.
- **Skills:** `petrobras-o11`, `petrobras-o11-setup`, `petrobras-o11-dev` e `petrobras-o11-seguranca`, escritas em
  português, com nomes de arquivo e ids sem acento.
- **Arquivos no projeto:** ficam em `docs/petrobras/`, em JSON para o que um script lê e escreve. O registro tem um
  arquivo por elemento, e o `projeto.json` aceita mais de uma aplicação desde a v1.
- **Regra obrigatória:** só é contornada com exceção registrada, e a violação que já existia só é apontada (5.6).
- **Projeto:** é um repositório git compartilhado pelo time. Sem ele, quem reconcilia o registro é a sonda.
- **Catálogo:** é a fonte única, e as referências de cada skill são geradas a partir dele.
- **Lição Petrobras aceita** vira regra do catálogo, e não um segundo arquivo de lições genéricas. Um arquivo à parte com
  ids `G-` colidiria com os do kit no `lessons.mjs show`.
- **Kit público:** desligado por padrão em projeto Petrobras.
- **Dossiê:** em Markdown.
- **Fatos técnicos do engagement** (NAFT, `PSys`, Copilot) entram no catálogo com a origem e o nível `recomendada`.

### A confirmar com o Alexandre

- O acesso à lista oficial de componentes internos (ela existe, mas ainda não temos acesso).
- O acesso ao Copilot e a um DSV da Petrobras, para os itens de `avaliacao/conferencia-petrobras.md`.
- O módulo e a aplicação do tema Petrobras para web e para mobile, e se o NAFT é esse tema.
- A convenção de nomes que vale (a das notas, a dos projetos reais ou as duas, conforme a época do projeto), até chegar o
  R04 ou o documento base.
- O modelo de documento que o time de segurança espera para o DAST, se houver.
- Quem mantém a família e quem lê os issues: o time de apoio, a TIC, as fábricas.
- Se a skill de cobertura de testes é da família ou genérica.
- Se o review adversarial pode mandar este desenho para provedores externos (Grok, Codex). Ele resume padrões internos da
  Petrobras, e a Petrobras restringe o uso de LLM não autorizada (reunião de 04/11).
