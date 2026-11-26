# Requisitos do MVP — Winrina Results

## 1. Visão geral

O Winrina Results é uma plataforma web para registro, acompanhamento e análise
do desempenho das apostas publicadas pelo Winrina.

O sistema possui uma área pública, destinada à consulta do histórico e dos
indicadores de desempenho, e uma área administrativa, utilizada para cadastrar,
importar e atualizar apostas.

Para o protótipo desta disciplina, o escopo foi reduzido às histórias de usuário
prioritárias necessárias para demonstrar o fluxo ponta a ponta da aplicação.

## 2. Escopo do protótipo

O protótipo contempla cinco histórias de usuário prioritárias:

1. Cadastro manual de apostas;
2. Importação de apostas por arquivo CSV;
3. Registro do resultado e cálculo automático de P/L;
4. Consulta pública ao histórico de apostas;
5. Visualização de indicadores globais de desempenho.

Funcionalidades como integração automática com Telegram, interpretação de
prints com IA, filtros avançados e análises segmentadas permanecem fora do
escopo desta versão.

---

## HU01 — Cadastrar aposta manualmente

**Como** administrador,  
**quero** cadastrar uma aposta manualmente,  
**para** registrar apostas mesmo quando não houver importação automática.

### Critérios de aceite

- O cadastro manual deve estar disponível apenas ao administrador.
- Devem ser informados evento, seleção, mercado, esporte, odd, stake,
  casa de aposta, tipo da aposta, data/hora do evento e resultado.
- Futebol deve ser o esporte padrão.
- O tipo da aposta deve ser Simples ou Múltipla.
- O resultado pode ser Pendente, Green, Red, Half Green, Half Red ou Void.
- A aposta cadastrada deve ser persistida no banco de dados.
- A aposta deve aparecer no histórico após o cadastro.
- A origem deve ser registrada como `MANUAL`.

---

## HU02 — Importar apostas por CSV

**Como** administrador,  
**quero** importar apostas em lote a partir de um arquivo CSV,  
**para** migrar para o sistema o histórico registrado antes da implantação.

### Critérios de aceite

- A importação deve estar disponível apenas ao administrador.
- O sistema deve aceitar arquivo CSV no formato definido pelo projeto.
- Cada linha válida representa uma aposta.
- Linhas inválidas devem ser identificadas.
- Uma linha inválida não deve impedir a importação das demais linhas válidas.
- As apostas válidas devem ser persistidas no banco de dados.
- A origem das apostas importadas deve ser registrada como `CSV`.
- As mesmas regras de cálculo e exibição aplicadas às apostas manuais também
  devem valer para as apostas importadas.

---

## HU03 — Registrar resultado e calcular P/L

**Como** administrador,  
**quero** registrar o resultado de uma aposta e ter seu P/L calculado
automaticamente,  
**para** manter os indicadores de desempenho consistentes.

### Critérios de aceite

Para stake `S` e odd decimal `O`:

- Green: `S × (O - 1)`
- Red: `-S`
- Half Green: `(S / 2) × (O - 1)`
- Half Red: `-S / 2`
- Void: `0`
- Pendente não possui P/L realizado.

Ao alterar odd, stake ou resultado de uma aposta já resolvida, o P/L deve ser
recalculado.

---

## HU04 — Consultar histórico público

**Como** visitante,  
**quero** consultar o histórico das apostas registradas,  
**para** verificar os resultados apresentados pelo Winrina.

### Critérios de aceite

- O histórico deve ser acessível sem autenticação.
- O visitante possui acesso somente de leitura.
- Devem ser exibidos os principais dados de cada aposta.
- Apostas pendentes devem ser identificadas como `Pendente`.
- O histórico deve utilizar dados reais obtidos pela API.
- Alterações realizadas pelo administrador devem ser refletidas no histórico.

---

## HU05 — Visualizar indicadores globais

**Como** visitante,  
**quero** visualizar indicadores consolidados das apostas resolvidas,  
**para** avaliar objetivamente o desempenho do Winrina.

### Critérios de aceite

O dashboard deve apresentar pelo menos:

- quantidade de apostas;
- P/L total em unidades;
- ROI;
- progressão;
- taxa de acerto;
- odd média.

### Fórmulas

`ROI (%) = P/L total / stake total × 100`

`Progressão (%) = P/L acumulado / 150 × 100`

Para taxa de acerto:

- Green e Half Green contam como acerto;
- Red e Half Red contam como erro;
- Void e Pendente não participam do cálculo.

A odd média deve ser calculada por média aritmética simples.

Apostas pendentes não devem participar dos indicadores de desempenho.