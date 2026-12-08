# Exercício 01 — Mapeando o sistema (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 40 min | leitura de código, rastreio, decisões de projeto |

## Objetivo

Entender o sistema bancário sem alterar uma linha.

## Requisitos

### Parte 1: use antes de ler

Rode [exemplo/app/Main.ts](../exemplo/app/Main.ts) e faça, nesta ordem:

1. Crie uma conta corrente e uma poupança.
2. Deposite em cada uma.
3. Saque um valor válido de cada uma.
4. Tente sacar mais do que o saldo de uma delas.
5. Tente depositar um valor negativo.
6. Feche o mês e liste as contas.

Anote o que a tela disse e o que aconteceu com o saldo.

### Parte 2: o mapa

| Arquivo | Responsabilidade | Depende de quem? |
| --- | --- | --- |
| `Conta` | | |
| `ContaCorrente` | | |
| `ContaPoupanca` | | |
| `Banco` | | |
| `Teclado` | | |
| `Main` | | |

Responda: onde exatamente o saldo é protegido?

### Parte 3: rastreie o fechamento

1. Que estrutura o `Banco` usa para decidir o que fazer?
2. O que acontece com uma conta de um tipo novo que ninguém lembrou de incluir?
3. O que acontece com a tarifa de uma conta corrente sem saldo?

### Parte 4: o saque que mente

1. Em que linha o saque é recusado?
2. Que linha imprime "Saque realizado"?
3. Por que as duas não conversam?

## Critérios de aceitação

- [ ] O sistema foi usado antes de o código ser lido com calma
- [ ] A tabela está completa
- [ ] A Parte 3 prevê o comportamento sem alterar o código
- [ ] A Parte 4 aponta as duas linhas

## Dica

Anote o saldo antes e depois de cada operação. Um número que não mudou também é informação.

---

Gabarito: não há, e é de propósito. Este exercício produz **o seu** mapa. Compare com o de um colega: onde divergirem, alguém viu algo que o outro não viu.
