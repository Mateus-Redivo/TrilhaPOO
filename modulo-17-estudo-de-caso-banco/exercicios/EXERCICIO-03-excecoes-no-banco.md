# Exercício 03 — Exceções no banco (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | erros próprios, mudança de contrato, onde tratar |

## Objetivo

Fazer a conta recusar em voz alta e lidar com as consequências para quem a usa.

## Requisitos

Continue do resultado do exercício 2.

1. Crie `SaldoInsuficienteError` (com saldo, valor e `get faltante`) e `ValorInvalidoError`.
2. Faça `depositar` e `sacar` lançarem os erros.
3. Procure **todas** as referências desses métodos (Shift+F12). Para cada uma, decida onde tratar.
4. A tarifa de uma conta sem saldo não pode interromper o fechamento das outras.
5. O que acontece ao fechar o mês de uma poupança vazia? Corrija.
6. No menu, uma mensagem para cada erro. Nenhuma operação inválida encerra o programa.

## Estrutura de pastas

```text
minhas-solucoes/modulo-17/ex03/
  exception/
    SaldoInsuficienteError.ts
    ValorInvalidoError.ts
  model/
    (as classes do banco)
  util/
    Teclado.ts
  app/
    Main.ts
```

## Exemplo de saída

Saque de 500 e depósito negativo numa conta com 100; depois o fechamento com uma segunda conta corrente vazia:

```text

1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair
Escolha uma opcao: 1
Nome do titular: Ana
Tipo (1-Corrente, 2-Poupanca, 3-Salario): 1
Criada: Conta 1 | Ana | R$ 0.00

1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair
Escolha uma opcao: 2
Numero da conta: 1
Valor do deposito: 100
Deposito realizado. Conta 1 | Ana | R$ 100.00

1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair
Escolha uma opcao: 3
Numero da conta: 1
Valor do saque: 500
Operacao recusada: saldo insuficiente. Faltam R$ 400.00.

1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair
Escolha uma opcao: 2
Numero da conta: 1
Valor do deposito: -5
Operacao recusada: o valor precisa ser maior que zero.

1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair
Escolha uma opcao: 1
Nome do titular: Bia
Tipo (1-Corrente, 2-Poupanca, 3-Salario): 1
Criada: Conta 2 | Bia | R$ 0.00

1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair
Escolha uma opcao: 6
Conta 2: tarifa pendente, saldo insuficiente.
Operacoes mensais processadas.

1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair
Escolha uma opcao: 0
Sistema encerrado.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O programa nunca diz "realizado" para uma operação recusada
- [ ] A decisão sobre a tarifa está explicada num comentário
- [ ] Não há `catch` que engole erros

## Dica

Um único `try` em volta da operação escolhida no menu cobre todos os casos de uma vez.

## Para refletir (leve para a aula)

Você mudou o contrato de dois métodos e o `tsc` não reclamou de nada. Como descobrir, num sistema grande, quem precisa ser ajustado? Que diferença faria se `sacar` devolvesse um resultado em vez de lançar?

---

Gabarito: [gabaritos/modulo-17/ex03-excecoes/](../../gabaritos/modulo-17/ex03-excecoes/), depois de tentar, não antes.
