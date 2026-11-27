# Revisão do Schema — Winrina Results

## Bet

### Chave primária
- `id`: UUID.
- Adequado para identificar apostas sem depender de sequência numérica.

### Campos obrigatórios
- `event`
- `selection`
- `market`
- `sport`
- `odds`
- `stake`
- `bookmaker`
- `type`
- `eventDate`
- `result`
- `source`

`profitLoss` é opcional porque apostas pendentes ainda não possuem resultado financeiro realizado.

### Tipos

- `odds`: `Decimal(10,4)`
- `stake`: `Decimal(12,2)`
- `profitLoss`: `Decimal(14,4)`

Foi evitado o uso de `Float` para reduzir problemas de precisão em cálculos financeiros.

### Enums

`BetType`
- SIMPLE
- MULTIPLE

`BetResult`
- PENDING
- GREEN
- RED
- HALF_GREEN
- HALF_RED
- VOID

`BetSource`
- MANUAL
- CSV

Os valores são fechados no escopo atual, justificando o uso de enums.

### Índices

Foram definidos índices em:

- `eventDate`
- `result`

Justificativa:

- `eventDate` será utilizado para ordenação e consultas do histórico;
- `result` será utilizado na separação entre apostas pendentes e resolvidas e nos cálculos do dashboard.

Para o volume previsto do projeto, não há necessidade de outros índices neste momento.

---

## Admin

### Chave primária
- `id`: UUID.

### E-mail
- `email` possui restrição `unique`.

Isso impede a existência de dois administradores com o mesmo e-mail.

### Senha
- o banco armazena apenas `passwordHash`;
- senha em texto puro nunca deve ser persistida.

---

## Nomenclatura

Os nomes das entidades e campos seguem a terminologia definida nas histórias de usuário e no contrato da API.

O código utiliza nomes em inglês conforme o guia do projeto.

---

## LGPD e minimização de dados

O sistema não necessita armazenar dados pessoais de visitantes.

A única informação pessoal necessária no MVP é o e-mail do administrador para autenticação.

Não são armazenados:

- nomes de visitantes;
- endereços;
- documentos;
- dados financeiros pessoais;
- informações desnecessárias de usuários públicos.

---

## Riscos identificados

### Crescimento do histórico

Com o volume atual previsto, os índices existentes são suficientes.

Caso o número de apostas cresça significativamente, consultas do dashboard poderão exigir novos índices ou agregações.

### Campos textuais

`market`, `sport` e `bookmaker` são armazenados como texto.

Isso simplifica o MVP, porém permite variações de escrita. Uma evolução futura pode normalizar essas categorias ou utilizar tabelas próprias.

### P/L armazenado

`profitLoss` é persistido mesmo sendo derivável de odd, stake e resultado.

Isso exige que alterações nesses campos sempre provoquem recálculo do P/L para evitar inconsistência.

---

## Conclusão

O schema atende às cinco histórias priorizadas e às necessidades de autenticação do MVP.

Não foram identificadas entidades ou relacionamentos adicionais obrigatórios para o escopo atual.