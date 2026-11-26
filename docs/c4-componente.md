# C4 — Diagrama de Componentes do Backend

```mermaid
flowchart LR
    FRONTEND[Frontend Web]

    ROUTES[Rotas / Controllers]
    SERVICES[Services / Regras de negócio]
    AUTH[Autenticação]
    VALIDATION[Validação de entrada]
    REPOSITORIES[Repositories / Acesso a dados]
    IMPORT[Importação CSV]
    METRICS[Cálculo de métricas]

    DATABASE[(PostgreSQL / Neon)]

    FRONTEND -->|HTTPS / JSON| ROUTES

    ROUTES --> VALIDATION
    ROUTES --> AUTH
    ROUTES --> SERVICES

    SERVICES --> IMPORT
    SERVICES --> METRICS
    SERVICES --> REPOSITORIES

    AUTH --> REPOSITORIES
    IMPORT --> REPOSITORIES
    METRICS --> REPOSITORIES

    REPOSITORIES --> DATABASE
```

## Responsabilidades

### Rotas / Controllers
Recebem requisições HTTP, chamam os serviços adequados e retornam respostas.

Não devem conter regras de negócio.

### Validação
Verifica os dados recebidos pela API antes do processamento.

### Autenticação
Protege as operações administrativas e valida a identidade do administrador.

### Services
Concentram as regras de negócio do sistema.

Entre suas responsabilidades estão:

- cadastro de apostas;
- atualização de resultados;
- cálculo de P/L;
- coordenação da importação CSV;
- geração dos indicadores do dashboard.

### Importação CSV
Processa arquivos CSV, valida cada linha e encaminha apostas válidas para persistência.

### Métricas
Calcula indicadores como:

- P/L total;
- ROI;
- progressão;
- taxa de acerto;
- odd média.

### Repositories
São responsáveis exclusivamente pelo acesso ao banco de dados.

Nenhuma consulta ao banco deve ser realizada diretamente pelas rotas.

### Banco de dados
PostgreSQL hospedado no Neon.