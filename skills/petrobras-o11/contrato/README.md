# O contrato no projeto

Os arquivos abaixo são a única interface entre as skills da família. Ficam no repositório do projeto e são versionados
com ele. **Versão 1 do contrato, rascunho** (0.1.0): os campos podem mudar até a 1.0. Depois dela, qualquer mudança que
quebre um projeto sobe a versão maior da família e o `versaoContrato`.

| Arquivo no projeto | Quem escreve | Quem lê | Esquema |
|---|---|---|---|
| `docs/petrobras/projeto.json` | `petrobras-o11-setup` | todas | `projeto.schema.json` |
| `docs/petrobras/registro/<modulo>/<tipo>/<elemento>.json` | `petrobras-o11-dev`; a `petrobras-o11-seguranca` reconcilia | `petrobras-o11-seguranca`; as futuras declaram | `registro.schema.json` |
| `docs/petrobras/seguranca/dossie-AAAA-MM-DD.md` | `petrobras-o11-seguranca` | pessoas (time de segurança, RT) | modelo em `petrobras-o11-seguranca/assets/` |
| `docs/petrobras/feedback-enviado.json` | `petrobras-o11-dev` | `petrobras-o11-dev` | a definir no plano |
| `docs/outsystems/lessons-log.md` | o `lessons.mjs` do o11-flow-kit | todas | o do kit |

## O registro

- **Um arquivo JSON por elemento.** O caminho `<modulo>/<tipo>/<elemento>` é a chave estável. Duas pessoas mexendo em
  elementos diferentes não geram conflito no merge.
- **Nunca guarda valor de segredo.** Uma credencial entra pelo nome da variável no Varconfig. O esquema recusa campos
  com nome de segredo nos detalhes, e o `registro.mjs` (no plano) também recusa valores com formato de segredo.
- **`origem`:** `agente`, quando a dev anotou enquanto trabalhava; `sonda`, quando a segurança encontrou o elemento no
  módulo e ele não estava no registro (uma mudança manual).

### Os tipos

| Tipo | O que registra | Produz | Consome |
|---|---|---|---|
| `rest-consumida` | Uma API REST consumida: URL base, autenticação, variáveis do Varconfig | dev, sonda | segurança |
| `soap-consumido` | Um web service SOAP consumido: WSDL, autenticação | dev, sonda | segurança |
| `rest-exposta` | Uma API REST exposta: endpoint, autenticação | dev, sonda | segurança |
| `soap-exposto` | Um web service SOAP exposto: endpoint, autenticação | dev, sonda | segurança |
| `base-externa` | Uma conexão de base externa, pelo nome | dev, sonda | segurança |
| `tela` | Uma tela: URL, acesso anônimo ou roles | dev, sonda | segurança |
| `role` | Uma role: se é pública, os grupos que a recebem | dev, sonda | segurança, liberação |
| `grupo` | Um grupo: as roles, o nível de autorização | dev | segurança, liberação |
| `propriedade` | Uma propriedade de site: se é secreta, se é confidencial (nunca o valor) | dev, sonda | segurança |
| `credencial` | Uma credencial, pelo nome da variável no Varconfig | dev | segurança, liberação |
| `timer` | Um timer | dev, sonda | segurança |
| `excecao` | Uma exceção a uma regra obrigatória: a regra, o motivo, o papel de quem pediu | dev | segurança, liberação |

Uma skill nova acrescenta tipos numa versão menor: no esquema, nesta tabela e no teste de estrutura.
