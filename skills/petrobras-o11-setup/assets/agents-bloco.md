# Regras Petrobras para OutSystems 11

Este projeto é da Petrobras. As regras abaixo se somam às do o11-flow-kit, que estão acima neste arquivo.

1. **Carregue a `petrobras-o11` primeiro.** Antes de qualquer brainstorming, plano ou mudança pelo MCP, leia
   `<pastaSkills>/petrobras-o11/SKILL.md`. No Claude Code, carregue a skill `petrobras-o11`. Ela diz qual skill
   especializada carregar.
2. **A regra Petrobras vale no que ela diz.** O kit e a skill oficial valem no como trabalhar com o MCP. Quando uma regra
   Petrobras e uma do kit se contradisserem, siga a Petrobras e diga isso à pessoa.
3. **Publique só no DSV,** e só depois de a pessoa confirmar o ambiente nesta sessão.
4. **Anote o registro.** Toda integração, API exposta, tela, role, grupo, propriedade, credencial, timer ou base externa
   que você criar, mudar ou remover entra em `docs/petrobras/registro/` na mesma tarefa.
5. **As lições ficam na Petrobras.** Não ofereça compartilhar uma lição com o kit público: esta regra substitui esse
   trecho da regra 2 do kit. O feedback para as skills Petrobras segue a `petrobras-o11-dev`.
6. **O código é de quem o gerou e do RT que o aprova.** O agente acelera, e o review humano continua obrigatório.
