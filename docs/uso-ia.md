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
| 27/11/2026 | ChatGPT Plus | Etapa 3 — Guia de código | Definir regras de arquitetura, qualidade, nomenclatura, testes e estrutura de prompts no AGENTS.md | Conteúdo revisado contra os requisitos da Etapa 3 | AGENTS.md versionado na raiz do projeto |
| 27/11/2026 | ChatGPT Plus | Etapa 3 — Linter e formatter | Configurar ESLint e Prettier no backend e frontend com regras de complexidade, tamanho de função e número de parâmetros | `npm run lint`, `npm run format:check` e `npm run build` executados sem erros | TypeScript do backend ajustado de 7.0.2 para 5.9.3 por incompatibilidade com typescript-eslint |
| 27/11/2026 | ChatGPT Plus | Etapa 4 — Banco de dados | Derivar o modelo de dados das HUs e configurar Prisma com PostgreSQL/Neon | Schema validado com `prisma validate`, migration aplicada e conferida no Neon | Modelo reduzido a Bet e Admin para evitar normalização desnecessária no MVP |
| 27/11/2026 | ChatGPT Plus | Etapa 4 — Migration e seed | Gerar migration inicial e seed fictício reexecutável | `prisma migrate status` confirmou banco sincronizado; seed executado duas vezes mantendo 6 apostas e 1 admin | Prisma Client configurado para ser gerado durante o build e não versionado |
| 27/11/2026 | ChatGPT Plus | Etapa 4 — Compatibilidade | Configurar Prisma no ambiente local e de produção | Prisma 7.10.1 validado com Node 24; build passou | Node local alterado de 26 para 24 para permanecer em versão oficialmente suportada pelo Prisma 7 |