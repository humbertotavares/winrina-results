# Diagrama Entidade-Relacionamento — Winrina Results

```mermaid
erDiagram
    BET {
        UUID id PK
        STRING event
        STRING selection
        STRING market
        STRING sport
        DECIMAL odds
        DECIMAL stake
        STRING bookmaker
        BET_TYPE type
        DATETIME eventDate
        BET_RESULT result
        DECIMAL profitLoss
        BET_SOURCE source
        DATETIME createdAt
        DATETIME updatedAt
    }

    ADMIN {
        UUID id PK
        STRING email UK
        STRING passwordHash
        DATETIME createdAt
        DATETIME updatedAt
    }
```

## Observações

### Bet

Representa uma aposta registrada no sistema.

- `id`: chave primária UUID.
- `type`: `SIMPLE` ou `MULTIPLE`.
- `result`: `PENDING`, `GREEN`, `RED`, `HALF_GREEN`, `HALF_RED` ou `VOID`.
- `source`: `MANUAL` ou `CSV`.
- `profitLoss`: opcional enquanto a aposta estiver pendente.

### Admin

Representa o administrador autorizado a modificar dados do sistema.

- `id`: chave primária UUID.
- `email`: valor único.
- `passwordHash`: hash da senha; a senha original não é persistida.

## Relacionamentos

No MVP não existe relacionamento direto entre `Admin` e `Bet`.

O sistema possui um único administrador e não há requisito de auditoria que exija registrar qual administrador criou ou modificou cada aposta.

Essa decisão mantém o modelo mínimo e coerente com as histórias de usuário priorizadas.