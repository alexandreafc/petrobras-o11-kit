# Catálogo de componentes Petrobras

Os componentes internos que a `petrobras-o11-dev` sugere antes de construir algo, e o gabarito da medição ("componente
Petrobras escolhido"). A lista oficial existe, mas ainda não temos acesso a ela. Enquanto isso, a lista abaixo reúne o
que as notas e o engagement citam, tudo `provisório`. Quando a lista oficial chegar, ela substitui esta.

Uma tarefa sem componente nesta lista manda consultar o Internal Forge antes de construir. O MCP não ajuda aqui: o
`listApps` mostra só o módulo aberto e o que ele já referencia.

## Formato

```
### C-001 · NAFT
- **Tipo:** UI
- **Para quê:** A identidade visual e o design system da Petrobras, referenciados pelas aplicações como o OutSystems UI.
- **Origem:** reuniões com a TIC de 28/10/2026 e 04/11/2026 (nome a confirmar)
- **Estado:** provisório
```

- **Tipo:** a tag do Internal Forge (`UI`, `Connector-External-API`, `Connector-DB`, `Logic`), `Testes`, ou `Plataforma`
  para o que a plataforma usa e a aplicação não referencia.
- **Estado:** `provisório` até a lista oficial, depois `oficial`.

## Componentes

### C-001 · NAFT
- **Tipo:** UI
- **Para quê:** A identidade visual e o design system da Petrobras. As aplicações o referenciam como referenciam o OutSystems UI, e ele deve ficar na versão vigente. Provável tema-base dos módulos de tela.
- **Origem:** reuniões com a TIC de 28/10/2026 e 04/11/2026 (nome a confirmar)
- **Estado:** provisório

### C-002 · OutSystems UI
- **Tipo:** UI
- **Para quê:** A base de UI das aplicações Reactive. Deve ficar na versão vigente: um componente desatualizado já quebrou uma aplicação.
- **Origem:** reunião com a TIC de 04/11/2026
- **Estado:** provisório

### C-003 · DLRS_UI_TH
- **Tipo:** UI
- **Para quê:** Componentes visuais reutilizáveis da aplicação utilitária DLRS.
- **Origem:** notas "Camadas Foundation, Core e End-user" e "Componentes Reutilizáveis e Internal Forge"
- **Estado:** provisório

### C-004 · PSGG_OutSystems_TH
- **Tipo:** UI
- **Para quê:** O tema da aplicação de qualidade PSGG, citado como exemplo de Foundation. Pode ser o tema Petrobras ou parte dele (a confirmar).
- **Origem:** nota "Architecture Canvas", tabela Quadrantes
- **Estado:** provisório

### C-005 · DLRS_SharePoint_IS
- **Tipo:** Connector-External-API
- **Para quê:** O conector do SharePoint (enviar, ler, listar e apagar arquivos). O token vem do consumidor: o componente nunca autentica sozinho.
- **Origem:** nota "Componentes Reutilizáveis e Internal Forge", Exemplos Práticos
- **Estado:** provisório

### C-006 · DLRS_ServiceNow_IS
- **Tipo:** Connector-External-API
- **Para quê:** O conector do ServiceNow.
- **Origem:** nota "Componentes Reutilizáveis e Internal Forge", tabela Tipos
- **Estado:** provisório

### C-007 · DLRS_Utils_LIB
- **Tipo:** Logic
- **Para quê:** Utilitários genéricos reutilizáveis.
- **Origem:** nota "Componentes Reutilizáveis e Internal Forge", tabela Tipos
- **Estado:** provisório

### C-008 · PSGG_Quality_LIB
- **Tipo:** Logic
- **Para quê:** Componentes de qualidade de código.
- **Origem:** nota "Componentes Reutilizáveis e Internal Forge", tabela Tipos
- **Estado:** provisório

### C-009 · BIRH_IS
- **Tipo:** Connector-DB
- **Para quê:** O conector de uma base integrada.
- **Origem:** notas "Camadas Foundation, Core e End-user" e "Componentes Reutilizáveis e Internal Forge"
- **Estado:** provisório

### C-010 · BINO_IS
- **Tipo:** Connector-DB
- **Para quê:** O conector de uma base integrada.
- **Origem:** notas "Camadas Foundation, Core e End-user" e "Componentes Reutilizáveis e Internal Forge"
- **Estado:** provisório

### C-011 · BDIEP_IS
- **Tipo:** Connector-DB
- **Para quê:** O conector de uma base integrada.
- **Origem:** nota "Componentes Reutilizáveis e Internal Forge", tabela Tipos
- **Estado:** provisório

### C-012 · BDD Framework
- **Tipo:** Testes
- **Para quê:** O framework oficial de testes automatizados, com os testes registrados no Test Manager.
- **Origem:** nota "Testes Automatizados com BDD Framework"
- **Estado:** provisório

### C-013 · PSys
- **Tipo:** Plataforma
- **Para quê:** O substituto homologado das entidades System, cujo acesso direto pelo código foi bloqueado. O módulo que a expõe ainda não foi identificado.
- **Origem:** comunicação de ambientes de 14/07/2026 e avaliação arquitetural do SIGEM (Sys Manager, mar/2026)
- **Estado:** provisório

### C-014 · PSGG_UserGroupManagement
- **Tipo:** Plataforma
- **Para quê:** A gestão central de grupos, integrada ao SailPoint e ao ServiceNow. A aplicação não a referencia: os grupos chegam por ela.
- **Origem:** comunicação de ambientes de 14/07/2026
- **Estado:** provisório

### C-015 · 1Y7R_SailPoint_Integration
- **Tipo:** Plataforma
- **Para quê:** A sincronização dos grupos OutSystems com o SailPoint IIQ. A aplicação não a referencia.
- **Origem:** nota "SailPoint IIQ e Gestão de Identidade"
- **Estado:** provisório
