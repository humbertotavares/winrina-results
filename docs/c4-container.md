# C4 — Diagrama de Containers

```mermaid
flowchart LR
    ADMIN[Administrador]
    VISITOR[Visitante]

    FRONTEND[Frontend Web<br/>React + Vite + TypeScript<br/>Vercel]
    BACKEND[Backend API<br/>Node.js + Express + TypeScript<br/>Render]
    DATABASE[(PostgreSQL<br/>Neon)]

    ADMIN -->|Usa área administrativa| FRONTEND
    VISITOR -->|Consulta área pública| FRONTEND

    FRONTEND -->|HTTPS / JSON<br/>API REST| BACKEND
    BACKEND -->|Leitura e escrita| DATABASE