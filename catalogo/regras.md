# Catálogo de regras Petrobras para OutSystems 11

A fonte única das regras da família. Cada skill recebe só as suas, num `references/regras.md` gerado deste arquivo (o
gerador entra no plano). Não edite os arquivos gerados: edite aqui e gere de novo.

## Formato

Um título e uma linha por campo. O título é `### PB-<TEMA>-NNN · título`. O id nunca é reaproveitado: uma regra que sai
fica com `Estado: a confirmar` ou é substituída por outra que diga qual id substitui.

```
### PB-SEG-001 · A autorização é decidida no servidor
- **Regra:** Toda ação que muda ou devolve dado protegido confere a role numa server action (Check<Role>), e não só na tela.
- **Nível:** obrigatória
- **Origem:** nota "Papéis Funcionais, Roles e Groups em OutSystems", seção Antipadrões; fonte citada na nota: página da CoI "Perfilamento básico usando framework de autorização"
- **Confere:** agente; Guardião
- **Skill:** petrobras-o11-dev
- **Fase:** dev
- **Estado:** vigente
```

- **Temas:**
  - `NOM`: nomes;
  - `ARQ`: camadas e dependências;
  - `INT`: integrações;
  - `SEG`: autenticação, autorização e segredos;
  - `DAD`: dados e desempenho;
  - `UI`: visual;
  - `TST`: testes;
  - `ENT`: ambientes e entrega.
- **Nível:** `obrigatória` ou `recomendada`.
  - Uma regra com fonte direta na CoI é `obrigatória`.
  - Uma regra inferida (a nota marca "⚠️ conhecimento consolidado") ou vinda do engagement é `recomendada`.
  - Uma regra inferida nunca é obrigatória, e o teste de estrutura confere isso.
- **Origem:** pode ser:
  - a nota e a seção, com a fonte que a nota cita;
  - `inferida`, seguida da nota;
  - a fonte primária do engagement (a reunião, a avaliação, a comunicação), nunca o caminho de um arquivo pessoal;
  - `lição, issue #N`.
- **Confere:** `agente`, ou a ferramenta ou o papel que confere: Guardião, AIMentor, Discovery, Acunetix, Test Manager ou
  RT.
- **Skill:** a skill dona: `petrobras-o11-setup`, `petrobras-o11-dev` ou `petrobras-o11-seguranca`.
- **Fase:** `setup`, `dev`, `seguranca` ou `liberacao`.
- **Estado:**
  - `vigente`;
  - `fontes divergem`, quando as fontes discordam (por exemplo, os sufixos de módulo);
  - `a confirmar`, quando falta a fonte oficial.
- **Trecho de Traditional Web:** é adaptado para Reactive, e a Origem diz `adaptado`.
  - Preparation vira data action e `OnInitialize`.
  - Variável de sessão vira variável de cliente ou parâmetro de tela.

## Regras

Nenhuma regra ainda. A extração das 26 notas e dos fatos técnicos do engagement é a primeira tarefa do plano.
