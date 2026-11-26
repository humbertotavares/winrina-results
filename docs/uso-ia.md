# Registro de uso de IA — Winrina Results

Este documento registra o uso de ferramentas de inteligência artificial durante
o desenvolvimento do projeto, incluindo finalidade, verificação dos resultados
e ajustes realizados manualmente.

| Data | Ferramenta / plano | Etapa | Prompt / objetivo | Verificação realizada | Ajustes manuais |
|---|---|---|---|---|---|
| 25/11/2026 | ChatGPT Plus | Planejamento | Recalcular o cronograma do projeto final considerando o prazo de entrega | Cronograma comparado com as etapas e entregáveis definidos no PDF da atividade | Escopo reduzido para um MVP de cinco histórias prioritárias |
| 25/11/2026 | ChatGPT Plus | Etapa 1 — Pacote de contexto | Definir estrutura inicial do repositório e documentação necessária | Estrutura conferida com os requisitos da Etapa 1 da atividade | Criado repositório com `/docs`, `/backend` e `/frontend` |
| 26/11/2026 | ChatGPT Plus | Etapa 1 — Requisitos | Refinar as histórias de usuário prioritárias e seus critérios de aceite | Histórias revisadas contra o escopo definido para o MVP | Funcionalidades não essenciais foram mantidas fora do escopo |
| 26/11/2026 | ChatGPT Plus | Etapa 1 — Arquitetura | Elaborar ADR justificando a arquitetura escolhida | Decisão comparada com restrições de prazo, custo, escala e tamanho da equipe | Adotado monólito modular em vez de microsserviços ou arquitetura orientada a eventos |
| 26/11/2026 | ChatGPT Plus | Etapa 1 — API | Elaborar contrato REST da API a partir das cinco histórias priorizadas | Cada HU foi associada a pelo menos um endpoint e foram revisadas entradas, saídas e erros | Endpoint genérico de edição não foi incluído para evitar expansão desnecessária do MVP |
| 26/11/2026 | ChatGPT Plus | Etapa 2 — Backend | Gerar o esqueleto Node.js + TypeScript com rota `/health` conectada ao Neon | A execução falhou inicialmente porque o código usava ES Modules sem configuração adequada no `package.json` | Corrigido `type` para `module` |
| 26/11/2026 | ChatGPT Plus | Etapa 2 — Backend | Executar TypeScript diretamente com Node.js | O import de `database.js` falhou durante desenvolvimento porque o arquivo fonte existente era `database.ts` | Adicionado `tsx` para execução em desenvolvimento |