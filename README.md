# Winrina Results

Plataforma web para registro, acompanhamento e análise de desempenho das apostas do Winrina.

O projeto foi desenvolvido como atividade prática da disciplina de TSI, com foco no uso de IA durante o ciclo de vida do software, desde a definição de requisitos até a implementação e publicação do protótipo.

## Escopo do MVP

O protótipo contempla cinco histórias de usuário prioritárias:

1. Cadastro manual de apostas;
2. Importação de apostas por CSV;
3. Registro de resultado com cálculo automático de P/L;
4. Consulta pública ao histórico de apostas;
5. Visualização de indicadores globais de desempenho.

Funcionalidades como integração automática com Telegram, interpretação de prints por IA, filtros avançados e análises segmentadas permanecem fora do escopo desta versão.

## Arquitetura

O projeto utiliza uma arquitetura de monólito modular, com separação entre frontend, backend e banco de dados.

### Stack

- Frontend: React + Vite + TypeScript
- Backend: Node.js + Express + TypeScript
- ORM: Prisma
- Banco de dados: PostgreSQL
- Banco em produção: Neon
- Backend em produção: Render
- Frontend em produção: Vercel

## Estrutura do projeto

```text
winrina-results/
├── backend/
├── frontend/
├── docs/
│   ├── requisitos.md
│   ├── ADR-001.md
│   ├── contrato-api.md
│   ├── c4-contexto.md
│   ├── c4-container.md
│   ├── c4-componente.md
│   └── uso-ia.md
├── AGENTS.md
└── README.md
```

## Documentação

A pasta `/docs` contém:

- histórias de usuário e critérios de aceite;
- decisão arquitetural;
- contrato da API;
- diagramas C4;
- registro de uso de IA.

## Execução

As instruções de instalação e execução serão adicionadas conforme o backend e o frontend forem implementados.

## Deploy

As URLs públicas serão adicionadas após a publicação dos serviços.

- Frontend: Vercel
- Backend: Render
- Banco: Neon

## Uso de IA

O uso de ferramentas de inteligência artificial durante o projeto é registrado em:

`docs/uso-ia.md`