# Exercício 02 — Polimorfismo no banco (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | classe abstrata, polimorfismo, fim dos `instanceof` |

## Objetivo

Substituir a cadeia de `instanceof` por um método que cada conta responde.

## Requisitos

Trabalhe numa cópia de `exemplo/`.

1. Torne `Conta` abstrata, com `abstract processarFimDeMes()`.
2. Implemente-o em `ContaCorrente` (tarifa) e `ContaPoupanca` (juros), usando `sacar` e `depositar`.
3. Troque o método do `Banco` por `processarTodas(contas: readonly Conta[])`, sem `instanceof`.
4. Crie `ContaSalario`: no fim do mês apenas informa que não há nada a processar.
5. Inclua o tipo no menu. A criação deve ficar numa função que devolve `Conta`.

## Estrutura de pastas

```text
minhas-solucoes/modulo-17/ex02/
  model/
    Conta.ts
    ContaCorrente.ts
    ContaPoupanca.ts
    ContaSalario.ts
    Banco.ts
  util/
    Teclado.ts
  app/
    Main.ts
```

## Exemplo de saída

Uma conta corrente com 100 e uma conta salário, com o fechamento do mês:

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
Escolha uma opcao: 1
Nome do titular: Bia
Tipo (1-Corrente, 2-Poupanca, 3-Salario): 3
Criada: Conta 2 | Bia | R$ 0.00

1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair
Escolha uma opcao: 6
Conta salario 2: nada a processar no fim do mes.
Operacoes mensais processadas.

1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair
Escolha uma opcao: 5
Conta 1 | Ana | R$ 87.10
Conta 2 | Bia | R$ 0.00

1-Criar 2-Depositar 3-Sacar 4-Saldo 5-Listar 6-Fechar mes 0-Sair
Escolha uma opcao: 0
Sistema encerrado.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `Banco` não tem `instanceof` e não importa nenhuma filha
- [ ] `ContaSalario` não exigiu mudar `Banco` nem `Conta`
- [ ] O menu inteiro continua funcionando

## Dica

Rode o `tsc` logo depois de tornar `Conta` abstrata: a lista de erros é o seu roteiro.

---

Gabarito: [gabaritos/modulo-17/ex02-polimorfismo/](../../gabaritos/modulo-17/ex02-polimorfismo/), depois de tentar, não antes.
