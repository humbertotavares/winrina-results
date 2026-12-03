# Relatório de Testes — Winrina

**Data da validação:** 03/12/2026  
**Ambiente:** Produção  
**Frontend:** Vercel  
**Backend:** Render  
**Banco de dados:** PostgreSQL / Neon

## 1. Objetivo

Este relatório registra a validação final do MVP do Winrina, verificando os critérios de aceite das cinco histórias de usuário priorizadas por meio de testes ponta a ponta no ambiente publicado.

Além dos testes E2E, foi executado um quality gate local com testes automatizados, lint e build do backend e do frontend.

---

## 2. Quality gate

Antes dos testes em produção, foram executadas as verificações de qualidade do projeto.

### Backend

- Testes automatizados: **20 testes aprovados**
- ESLint: **sem erros**
- Build TypeScript: **concluído com sucesso**

### Frontend

- ESLint: **sem erros**
- Build Vite/TypeScript: **concluído com sucesso**

**Resultado:** aprovado.

---

## 3. Testes ponta a ponta

### HU01 — Cadastro manual de aposta

**Objetivo:** verificar se um administrador autenticado consegue cadastrar uma aposta manualmente.

**Procedimento:**

1. Acesso ao painel administrativo publicado.
2. Login com usuário administrativo de teste.
3. Cadastro de uma aposta com:
   - evento: E2E Winrina x Teste;
   - seleção: Winrina;
   - mercado: Moneyline;
   - esporte: Futebol;
   - odd: 2.00;
   - stake: 1u;
   - resultado: Green.
4. Consulta da página pública de resultados.

**Resultado esperado:**

- aposta persistida;
- aposta exibida no histórico público;
- resultado Green;
- P/L calculado como +1.00u.

**Resultado obtido:** aprovado.

---

### HU02 — Importação de apostas por CSV

**Objetivo:** verificar a importação de múltiplas apostas e o tratamento individual de linhas inválidas.

**Procedimento:**

1. Envio de arquivo CSV contendo 5 registros.
2. O arquivo possuía 3 linhas válidas e 2 propositalmente inválidas.
3. Consulta do resultado da importação.
4. Verificação das apostas importadas no histórico público.

**Resultado esperado:**

- 5 linhas processadas;
- 3 apostas importadas;
- 2 apostas rejeitadas;
- linhas inválidas não impedem a importação das válidas.

**Resultado obtido:**

- **3 importadas**
- **2 rejeitadas**
- **5 processadas**

**Resultado:** aprovado.

---

### HU03 — Liquidação e atualização do resultado

**Objetivo:** verificar se o administrador consegue alterar o resultado de uma aposta e se o P/L é recalculado corretamente.

**Procedimento:**

1. Alteração da aposta de teste de Green para Red.
2. Consulta da página pública.
3. Verificação do novo P/L.
4. Alteração da mesma aposta novamente para Green.
5. Nova consulta da página pública.

**Resultado esperado:**

- Red com P/L de -1.00u;
- Green com P/L de +1.00u;
- o sistema recalcula o valor em vez de acumular resultados anteriores;
- indicadores globais são atualizados.

**Resultado obtido:** aprovado.

---

### HU04 — Histórico público de apostas

**Objetivo:** verificar o acesso público ao histórico de apostas.

**Procedimento:**

1. Acesso à página pública sem autenticação.
2. Verificação das apostas cadastradas manualmente e importadas via CSV.
3. Verificação dos diferentes estados de resultado.
4. Verificação da ordenação dos registros.

**Resultado esperado:**

- acesso sem login;
- histórico disponível publicamente;
- apostas apresentadas da data de evento mais recente para a mais antiga;
- estados Green, Red, Half Green, Half Red, Void e Pendente representados corretamente quando presentes;
- ausência de informações administrativas sensíveis.

**Resultado obtido:** aprovado.

---

### HU05 — Dashboard global de desempenho

**Objetivo:** verificar o cálculo e a atualização dos indicadores globais.

**Indicadores avaliados:**

- P/L total;
- ROI;
- win rate;
- progressão;
- odd média;
- total de apostas resolvidas.

**Procedimento:**

1. Consulta dos indicadores na página pública.
2. Alteração do resultado de uma aposta pelo painel administrativo.
3. Nova consulta do dashboard.

**Resultado esperado:**

- P/L atualizado;
- ROI atualizado;
- win rate atualizado;
- progressão atualizada;
- odd média coerente com os registros;
- número de apostas resolvidas coerente com o banco de dados.

**Resultado obtido:** aprovado.

---

## 4. Resultado consolidado

| História | Cenário | Resultado |
|---|---|---|
| HU01 | Cadastro manual | Aprovado |
| HU02 | Importação CSV | Aprovado |
| HU03 | Liquidação e recálculo de P/L | Aprovado |
| HU04 | Histórico público | Aprovado |
| HU05 | Dashboard global | Aprovado |

**Total: 5/5 histórias aprovadas.**

---

## 5. Conclusão

O MVP do Winrina foi validado ponta a ponta no ambiente de produção.

Os fluxos públicos e administrativos funcionaram de forma integrada entre frontend, backend e banco de dados. Os critérios de aceite das cinco histórias priorizadas foram atendidos, e o projeto também passou pelas verificações locais de testes automatizados, lint e build.

A versão validada pode ser considerada a versão final funcional do protótipo.
