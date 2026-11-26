# Contrato da API — Winrina Results

## 1. Visão geral

A API do Winrina Results fornece os recursos necessários para o MVP da aplicação.

O frontend se comunica com o backend por meio de uma API REST utilizando HTTPS
e JSON.

### Base URL

Em desenvolvimento:

`http://localhost:3000`

Em produção:

`https://<backend-render>.onrender.com`

### Formato padrão de erros

Todas as respostas de erro devem seguir a estrutura:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Descrição legível do erro"
  }
}
```

### Autenticação

Endpoints administrativos exigem autenticação.

O administrador realiza login e recebe um token de acesso, enviado posteriormente
no cabeçalho:

`Authorization: Bearer <token>`

Endpoints públicos não exigem autenticação.

---

# 2. Health Check

## GET /health

Verifica se a API está disponível e consegue acessar o banco de dados.

### Autenticação

Não requerida.

### Entrada

Nenhuma.

### Resposta — 200 OK

```json
{
  "api": "ok",
  "database": "ok"
}
```

### Erros

#### 503 Service Unavailable

```json
{
  "error": {
    "code": "DATABASE_UNAVAILABLE",
    "message": "Não foi possível acessar o banco de dados."
  }
}
```

---

# 3. Autenticação

## POST /auth/login

Autentica o administrador do sistema.

### Autenticação

Não requerida.

### Entrada

```json
{
  "email": "admin@example.com",
  "password": "senha"
}
```

### Resposta — 200 OK

```json
{
  "token": "jwt-token"
}
```

### Erros

#### 400 Bad Request

Campos obrigatórios ausentes ou inválidos.

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "E-mail e senha são obrigatórios."
  }
}
```

#### 401 Unauthorized

Credenciais inválidas.

```json
{
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Credenciais inválidas."
  }
}
```

---

# 4. Apostas

## POST /bets

Cadastra manualmente uma nova aposta.

Relacionado à HU01 — Cadastrar aposta manualmente.

### Autenticação

Obrigatória.

### Entrada

```json
{
  "event": "Flamengo x Palmeiras",
  "selection": "Flamengo",
  "market": "Moneyline",
  "sport": "Futebol",
  "odds": 2.10,
  "stake": 1,
  "bookmaker": "Bet365",
  "type": "SIMPLE",
  "eventDate": "2026-11-28T21:30:00-03:00",
  "result": "PENDING"
}
```

### Regras

- `sport` assume `Futebol` quando não informado.
- `odds` deve ser maior que 1.
- `stake` deve ser maior que 0.
- `type` deve ser `SIMPLE` ou `MULTIPLE`.
- `result` deve ser um dos seguintes:
  - `PENDING`
  - `GREEN`
  - `RED`
  - `HALF_GREEN`
  - `HALF_RED`
  - `VOID`
- A origem deve ser armazenada automaticamente como `MANUAL`.
- Caso o resultado já seja resolvido, o P/L deve ser calculado automaticamente.

### Resposta — 201 Created

```json
{
  "id": "uuid",
  "event": "Flamengo x Palmeiras",
  "selection": "Flamengo",
  "market": "Moneyline",
  "sport": "Futebol",
  "odds": 2.10,
  "stake": 1,
  "bookmaker": "Bet365",
  "type": "SIMPLE",
  "eventDate": "2026-11-28T21:30:00-03:00",
  "result": "PENDING",
  "profitLoss": null,
  "source": "MANUAL",
  "createdAt": "2026-11-26T12:00:00Z"
}
```

### Erros

#### 400 Bad Request

Dados inválidos.

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Odd deve ser maior que 1."
  }
}
```

#### 401 Unauthorized

Administrador não autenticado.

---

## GET /bets

Retorna o histórico público de apostas.

Relacionado à HU04 — Consultar histórico público.

### Autenticação

Não requerida.

### Entrada

Nenhuma obrigatória.

### Resposta — 200 OK

```json
{
  "bets": [
    {
      "id": "uuid",
      "event": "Flamengo x Palmeiras",
      "selection": "Flamengo",
      "market": "Moneyline",
      "sport": "Futebol",
      "odds": 2.10,
      "stake": 1,
      "bookmaker": "Bet365",
      "type": "SIMPLE",
      "eventDate": "2026-11-28T21:30:00-03:00",
      "result": "GREEN",
      "profitLoss": 1.10
    }
  ]
}
```

### Regras

- O endpoint é somente leitura.
- Apostas pendentes devem ser retornadas normalmente.
- Apostas pendentes possuem `profitLoss = null`.
- Dados administrativos ou credenciais nunca devem ser retornados.

### Erros

#### 500 Internal Server Error

Falha inesperada ao consultar o histórico.

---

## PATCH /bets/:id/result

Atualiza o resultado de uma aposta e recalcula seu P/L.

Relacionado à HU03 — Registrar resultado e calcular P/L.

### Autenticação

Obrigatória.

### Parâmetro de rota

`id` — identificador UUID da aposta.

### Entrada

```json
{
  "result": "GREEN"
}
```

### Valores aceitos

- `PENDING`
- `GREEN`
- `RED`
- `HALF_GREEN`
- `HALF_RED`
- `VOID`

### Regras de P/L

Para stake `S` e odd decimal `O`:

- Green: `S × (O - 1)`
- Red: `-S`
- Half Green: `(S / 2) × (O - 1)`
- Half Red: `-S / 2`
- Void: `0`
- Pending: `null`

### Resposta — 200 OK

```json
{
  "id": "uuid",
  "result": "GREEN",
  "profitLoss": 1.10
}
```

### Erros

#### 400 Bad Request

Resultado inválido.

#### 401 Unauthorized

Administrador não autenticado.

#### 404 Not Found

Aposta não encontrada.

```json
{
  "error": {
    "code": "BET_NOT_FOUND",
    "message": "Aposta não encontrada."
  }
}
```

---

# 5. Importação CSV

## POST /bets/import

Importa apostas em lote a partir de um arquivo CSV.

Relacionado à HU02 — Importar apostas por CSV.

### Autenticação

Obrigatória.

### Content-Type

`multipart/form-data`

### Entrada

Campo:

`file` — arquivo `.csv`

### Estrutura esperada do CSV

```csv
event,selection,market,sport,odds,stake,bookmaker,type,eventDate,result
Flamengo x Palmeiras,Flamengo,Moneyline,Futebol,2.10,1,Bet365,SIMPLE,2026-11-28T21:30:00-03:00,GREEN
```

### Regras

- Cada linha representa uma aposta.
- A origem deve ser definida automaticamente como `CSV`.
- Linhas válidas devem ser importadas mesmo quando outras linhas forem inválidas.
- Linhas inválidas devem ser informadas ao administrador.
- Quando o resultado estiver resolvido, o P/L deve ser calculado automaticamente.

### Resposta — 200 OK

```json
{
  "totalRows": 10,
  "imported": 8,
  "failed": 2,
  "errors": [
    {
      "row": 4,
      "message": "Odd inválida."
    },
    {
      "row": 7,
      "message": "Resultado inválido."
    }
  ]
}
```

### Erros

#### 400 Bad Request

Arquivo ausente ou formato inválido.

```json
{
  "error": {
    "code": "INVALID_FILE",
    "message": "Um arquivo CSV válido deve ser informado."
  }
}
```

#### 401 Unauthorized

Administrador não autenticado.

---

# 6. Dashboard

## GET /dashboard

Retorna os indicadores globais das apostas elegíveis.

Relacionado à HU05 — Visualizar indicadores globais.

### Autenticação

Não requerida.

### Entrada

Nenhuma.

### Resposta — 200 OK

```json
{
  "totalBets": 80,
  "profitLoss": 12.4,
  "totalStake": 142,
  "roi": 8.73,
  "progression": 8.27,
  "winRate": 61.2,
  "averageOdds": 1.91
}
```

### Regras

#### P/L

Soma do P/L das apostas resolvidas elegíveis.

#### ROI

`ROI (%) = P/L total / stake total × 100`

#### Progressão

`Progressão (%) = P/L acumulado / 150 × 100`

#### Taxa de acerto

Green e Half Green contam como acerto.

Red e Half Red contam como erro.

Void e Pending não participam do cálculo.

#### Odd média

Média aritmética simples das odds das apostas elegíveis.

#### Apostas pendentes

Não participam dos indicadores de desempenho.

### Erros

#### 500 Internal Server Error

Falha inesperada ao calcular os indicadores.

---

# 7. Matriz de rastreabilidade

| História de usuário | Endpoint(s) |
|---|---|
| HU01 — Cadastrar aposta manualmente | `POST /bets` |
| HU02 — Importar apostas por CSV | `POST /bets/import` |
| HU03 — Registrar resultado e calcular P/L | `PATCH /bets/:id/result` |
| HU04 — Consultar histórico público | `GET /bets` |
| HU05 — Visualizar indicadores globais | `GET /dashboard` |

Endpoints de infraestrutura e suporte:

- `GET /health`
- `POST /auth/login`

---

# 8. Fora do escopo do protótipo

Os seguintes recursos permanecem previstos para evolução futura, mas não fazem
parte do escopo implementado nesta entrega:

- captura automática de apostas via Telegram;
- interpretação automática de prints com IA;
- filtros avançados;
- pesquisa textual;
- exportação de resultados;
- análises segmentadas;
- segundo canal do Winrina.