# Retrospectiva sobre o uso de IA

## 1. Ferramentas utilizadas e limitações

A principal ferramenta utilizada durante o desenvolvimento foi o **ChatGPT Plus**, empregado desde a organização do contexto arquitetural até a implementação e validação do frontend e backend.

A IA foi usada para apoiar a criação da estrutura do projeto, modelo de dados, migrations, serviços, endpoints, testes, documentação OpenAPI, componentes React, ajustes de interface e diagnóstico de erros.

A principal limitação observada não esteve relacionada à quantidade de uso disponível, mas à necessidade constante de fornecer contexto preciso. Quando uma instrução era genérica, a IA frequentemente produzia soluções tecnicamente válidas, porém desalinhadas com a arquitetura ou com o escopo definido. Também foi necessário conferir versões atuais de bibliotecas e particularidades do ambiente, pois sugestões aparentemente corretas podiam gerar incompatibilidades.

## 2. Critérios de qualidade seguidos pela IA

A IA apresentou bom desempenho espontâneo em tarefas como organização de arquivos, nomes relativamente descritivos, tipagem TypeScript, separação de responsabilidades e tratamento de estados básicos do frontend.

Entretanto, alguns critérios só foram respeitados de forma consistente depois de serem explicitados no `AGENTS.md` e reforçados nos prompts, principalmente limites de complexidade, tamanho de funções, número de parâmetros, separação entre rota, serviço e repositório e proibição de regras de negócio diretamente nos controllers.

O uso do ESLint foi importante porque transformou parte desses critérios em verificações objetivas. Em alguns casos, o código gerado funcionava corretamente, mas não atendia às regras de qualidade configuradas.

## 3. Erros e problemas detectados

Um dos problemas ocorreu na configuração do TypeScript e ESLint. Inicialmente foi utilizada uma versão do TypeScript incompatível com a versão instalada do `typescript-eslint`. O erro foi identificado durante a instalação e corrigido com o downgrade para uma versão compatível.

Outro problema aconteceu quando uma configuração de ESLint do frontend, com regras específicas de React, foi aplicada incorretamente ao backend. A configuração precisou ser separada e corrigida.

Também houve problemas gerados durante a implementação do frontend. O uso de `FormEvent` como import normal causou falha no build devido a `verbatimModuleSyntax`, exigindo um `type-only import`. Em outro momento, o ESLint rejeitou uma chamada que atualizava estado a partir de um `useEffect`, levando à refatoração do carregamento inicial.

Durante o deploy também foi identificada uma falha causada pela variável `DIRECT_URL` ausente no Render após o build passar a executar `prisma generate`. O ambiente de produção precisou ser ajustado.

## 4. Divergências em relação à arquitetura

A maior preocupação durante o desenvolvimento foi impedir que a IA concentrasse regras de negócio diretamente nas rotas ou componentes.

O backend foi mantido como um monólito modular, com responsabilidades separadas entre rotas, controllers, services e repositories. O cálculo de P/L foi implementado como regra de domínio reutilizável, em vez de ser duplicado nos endpoints de cadastro, atualização e importação.

No frontend, as chamadas HTTP foram concentradas em uma camada de serviços. Isso evitou que cada componente realizasse chamadas diretamente para a API e manteve coerência com as decisões arquiteturais definidas antes da implementação.

Quando a IA sugeriu elementos de interface fora do escopo, como abas de análises, filtros e outras funcionalidades não previstas nas histórias priorizadas, esses elementos foram removidos para manter aderência ao MVP.

## 5. Proporção aproximada do código

A maior parte do código inicial foi gerada com apoio da IA, mas praticamente todos os incrementos passaram por execução, teste, revisão e algum nível de ajuste.

Como estimativa, aproximadamente **60% do código foi aceito com alterações pequenas**, **30% precisou de ajustes relevantes após testes, lint ou integração**, e cerca de **10% foi refeito ou reorganizado devido a incompatibilidades, erros ou divergências de arquitetura**.

Esses números não representam apenas edição manual de linhas, mas também mudanças realizadas em interação com a IA após a identificação de problemas.

## 6. O que seria feito diferente

Em um novo projeto, o pacote de contexto e o guia de código seriam definidos ainda mais cedo e enviados sistematicamente junto com cada tarefa.

Também seriam evitados pedidos grandes. A abordagem que funcionou melhor foi implementar uma história ou uma pequena função por vez, executar os testes imediatamente e somente então continuar.

Outro ponto seria realizar a verificação de versões e compatibilidade das dependências antes da instalação, reduzindo retrabalho com ferramentas como TypeScript, ESLint e Prisma.

Por fim, o processo confirmou que a IA foi mais eficiente quando utilizada como ferramenta de geração e revisão incremental, e não como substituta da validação técnica. Testes automatizados, lint, build, deploy e testes ponta a ponta foram essenciais para distinguir código aparentemente correto de código realmente integrado e funcional.