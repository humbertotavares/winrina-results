# C4 — Diagrama de Contexto

```mermaid
flowchart LR
    ADMIN[Administrador<br/>Humberto]
    VISITOR[Visitante]
    SYSTEM[Winrina Results<br/>Plataforma web de registro<br/>e análise de apostas]

    ADMIN -->|Cadastra, importa e liquida apostas| SYSTEM
    VISITOR -->|Consulta histórico e indicadores| SYSTEM