# AGENTS.md — Winrina Results

## 1. Objetivo

Este arquivo define as regras que ferramentas de IA devem seguir ao gerar ou modificar código no projeto Winrina Results.

Toda alteração deve respeitar:

- as histórias de usuário em `docs/requisitos.md`;
- o ADR em `docs/ADR-001.md`;
- o contrato da API em `docs/contrato-api.md`;
- os diagramas C4 em `/docs`.

A IA não deve adicionar funcionalidades, dependências ou abstrações que não sejam necessárias para o escopo atual.

---

## 2. Arquitetura

O sistema utiliza um monólito modular com:

- frontend: React + Vite + TypeScript;
- backend: Node.js + Express + TypeScript;
- banco: PostgreSQL no Neon;
- ORM: Prisma;
- deploy do frontend: Vercel;
- deploy do backend: Render.

### Backend

O backend deve respeitar a seguinte separação de responsabilidades:

#### Routes / Controllers

Responsáveis por:

- receber requisições HTTP;
- acessar parâmetros, body e headers;
- chamar os services;
- transformar resultados em respostas HTTP.

Não devem:

- conter regras de negócio;
- executar SQL;
- acessar Prisma diretamente;
- implementar cálculos de P/L ou métricas.

#### Services

Responsáveis por:

- regras de negócio;
- cadastro de apostas;
- liquidação;
- cálculo de P/L;
- cálculo de indicadores;
- coordenação da importação CSV.

Services não devem depender de Express.

#### Repositories

Responsáveis exclusivamente por:

- leitura e escrita no banco;
- consultas usando Prisma.

Nenhum acesso ao banco deve ocorrer diretamente em routes/controllers.

#### Validation

Toda entrada externa deve ser validada antes de chegar às regras de negócio.

Dados inválidos devem produzir erros específicos e previsíveis.

---

## 3. Frontend

Componentes React devem ser responsáveis principalmente por apresentação e interação.

Chamadas HTTP não devem ficar espalhadas pelos componentes.

Toda comunicação com a API deve passar por uma camada de serviços, por exemplo:

`src/services/`

Componentes devem tratar explicitamente:

- loading;
- erro;
- estado vazio;
- sucesso.

---

## 4. Convenções de nomes

Usar nomes em inglês no código.

### Variáveis e funções

Usar `camelCase`.

Exemplos:

`calculateProfitLoss`

`totalStake`

### Classes, tipos e componentes React

Usar `PascalCase`.

Exemplos:

`BetService`

`DashboardPage`

`BetResult`

### Constantes globais

Usar `UPPER_SNAKE_CASE`.

Exemplo:

`DEFAULT_BANKROLL`

### Arquivos

Preferir nomes descritivos e consistentes.

Evitar abreviações que prejudiquem compreensão.

---

## 5. Funções

Uma função deve possuir uma única responsabilidade clara.

Como regra geral:

- máximo recomendado: 30 linhas;
- máximo recomendado: 4 parâmetros;
- evitar mais de 3 níveis de indentação.

Se uma função ultrapassar esses limites, avaliar extração de responsabilidades antes de aumentar o limite.

Não criar funções artificiais apenas para obedecer numericamente aos limites.

---

## 6. Tratamento de erros

Não ignorar erros silenciosamente.

Erros da API devem usar o formato definido no contrato:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Mensagem legível"
  }
}
```

Usar códigos específicos quando possível.

Exemplos:

- `VALIDATION_ERROR`
- `INVALID_CREDENTIALS`
- `BET_NOT_FOUND`
- `DATABASE_UNAVAILABLE`

Não retornar stack traces, credenciais ou detalhes internos ao cliente.

---

## 7. Comentários

Não comentar código óbvio.

Comentários devem explicar principalmente:

- decisões não evidentes;
- regras de negócio;
- trade-offs;
- motivos de uma implementação específica.

Evitar comentários que apenas repitam o que o código já expressa.

---

## 8. Tipagem

TypeScript deve permanecer em modo `strict`.

Evitar:

- `any`;
- casts desnecessários;
- `@ts-ignore`.

Caso um desses recursos seja realmente necessário, a justificativa deve ser explícita.

---

## 9. Banco de dados

O acesso ao PostgreSQL deve ocorrer pela camada de repository.

Migrations devem ser versionadas.

Não alterar manualmente o banco de produção de forma que não possa ser reproduzida pelas migrations.

Nenhuma credencial ou connection string pode ser adicionada ao Git.

---

## 10. Testes

Toda regra de negócio relevante deve possuir teste automatizado.

São obrigatórios testes para:

- Green;
- Red;
- Half Green;
- Half Red;
- Void;
- cálculo de ROI;
- cálculo de progressão;
- taxa de acerto.

Ao corrigir um bug de regra de negócio, adicionar um teste que reproduza o problema sempre que possível.

Código gerado pela IA só deve ser considerado concluído quando:

1. compilar;
2. passar no linter;
3. passar nos testes existentes.

---

## 11. Dependências

Não instalar uma nova biblioteca sem necessidade clara.

Antes de sugerir uma dependência, verificar:

- se ela existe;
- se é mantida;
- se a funcionalidade não pode ser implementada adequadamente com dependências já presentes.

Evitar dependências que aumentem a complexidade sem benefício proporcional.

---

## 12. Segurança

Nunca incluir no código ou em prompts:

- senhas;
- tokens;
- chaves de API;
- connection strings.

Segredos devem permanecer em variáveis de ambiente.

Endpoints administrativos devem exigir autenticação.

Entradas externas nunca devem ser consideradas confiáveis.

---

## 13. Escopo

Não implementar funcionalidades fora das histórias priorizadas sem solicitação explícita.

O MVP atual contempla:

1. cadastro manual de apostas;
2. importação CSV;
3. registro de resultado e cálculo de P/L;
4. histórico público;
5. indicadores globais.

Integração com Telegram e leitura de imagens por IA estão fora do escopo atual.

---

## 14. Estrutura obrigatória dos prompts de desenvolvimento

Toda solicitação relevante à IA deve, sempre que possível, seguir esta estrutura:

### Contexto

Informações do projeto e arquivos relacionados à tarefa.

### Tarefa

Alteração específica que deve ser realizada.

### Critérios de qualidade

Regras de arquitetura, legibilidade, testes e comportamento esperado.

### Restrições

O que não pode ser alterado ou adicionado.

### Formato de saída

Arquivos que devem ser criados ou modificados e como a resposta deve ser apresentada.

---

## 15. Regra de execução

Trabalhar em incrementos pequenos.

Cada incremento deve terminar com:

1. código funcionando;
2. build passando;
3. linter sem erros;
4. testes relevantes passando;
5. alteração revisada;
6. commit pequeno e descritivo.

Não gerar grandes partes do sistema de uma única vez.