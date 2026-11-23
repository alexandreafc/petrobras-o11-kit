# Dossiê de segurança: <aplicação> (<código>), <AAAA-MM-DD>

> Gerado pela `petrobras-o11-seguranca` <versão> a partir do registro do projeto e de uma leitura dos módulos. Nenhum
> valor de credencial aparece neste documento. Este é o modelo provisório: ele muda quando chegar o modelo do time de
> segurança.

## 1. A aplicação

- Código, nome, tipo (web, mobile ou ambos) e modelo de acesso (B2E, B2B ou B2C)
- Módulos lidos e a data da leitura
- Itens do registro conferidos na sonda: <n> de <total>

## 2. Telas

| Módulo | Tela | URL | Acesso (anônimo ou roles) | Origem |
|---|---|---|---|---|

## 3. APIs e serviços expostos

| Módulo | Endpoint | Protocolo | Autenticação | Consumidores | Origem |
|---|---|---|---|---|---|

## 4. Integrações consumidas

| Módulo | Destino | Protocolo | URL base ou WSDL | Autenticação | TLS | Variáveis do Varconfig | Origem |
|---|---|---|---|---|---|---|---|

## 5. Bases externas

| Módulo | Conexão | Variáveis do Varconfig | Origem |
|---|---|---|---|

## 6. Roles e grupos

| Role ou grupo | Pública | Grupos ou roles | Nível de autorização |
|---|---|---|---|

## 7. Propriedades secretas e credenciais (só os nomes)

| Módulo | Nome | Secreta no módulo | Variável do Varconfig |
|---|---|---|---|

## 8. Exceções a regras obrigatórias

| Regra | Elemento | Motivo | Papel de quem pediu |
|---|---|---|---|

## 9. O que a sonda apontou contra as regras

Por exemplo: tela anônima, API sem autenticação, endpoint sem HTTPS, segredo fora de propriedade secreta.

## 10. Pendências

- Divergências entre o registro e os módulos que a pessoa ainda não resolveu
- Campos em branco (finalidade, classificação)

## 11. O que só uma pessoa confere

| Item | Quem confere | Situação |
|---|---|---|
| Cadastro da aplicação na rotina do Acunetix (DAST) | time de desenvolvimento | |
| Débitos de segurança no AIMentor | time de desenvolvimento | |
| Credenciais novas no Varconfig e no Conan | RT | |
| Conectividade com a rede interna (firewall, DNS, rotas), quando houver | TIC, com parecer da SI | |
