# Exercício 02 — Caixa eletrônico (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h30 | erros próprios, estreitamento no `catch`, menu com `readline` |

## Objetivo

Construir um caixa em que nenhuma falha passa em silêncio e nenhuma entrada do usuário derruba o programa.

## Requisitos

### Erros (pasta `exception/`)

- `ValorInvalidoError`: valor que não é um número maior que zero.
- `NotaIndisponivelError`: o caixa só tem notas de 10.
- `SaldoInsuficienteError`: guarda saldo e valor, com `get faltante`.

### Classe ContaCaixa (pasta `model/`)

- Saldo privado com `get`.
- `depositar(valor)` e `sacar(valor)`.
- O saque confere, nesta ordem: valor, nota, saldo.

### Programa Main (pasta `app/`)

- Menu: sacar, depositar, saldo, sair. A conta começa com 100.
- Uma mensagem para cada tipo de erro.
- Erro desconhecido é repassado.
- `finally` imprime `--- operacao encerrada ---`.
- Feche a interface de leitura na saída.

## Estrutura de pastas

```text
minhas-solucoes/modulo-15/ex02/
  exception/
    ValorInvalidoError.ts
    NotaIndisponivelError.ts
    SaldoInsuficienteError.ts
  model/
    ContaCaixa.ts
  app/
    Main.ts
```

## Exemplo de saída

```text

1 - Sacar | 2 - Depositar | 3 - Saldo | 0 - Sair
Escolha uma opcao: 1
Valor do saque: 250
Nao foi possivel concluir: Saldo insuficiente. Faltam R$ 150.00.
--- operacao encerrada ---

1 - Sacar | 2 - Depositar | 3 - Saldo | 0 - Sair
Escolha uma opcao: 1
Valor do saque: 15
Nao foi possivel concluir: O caixa so possui notas de R$ 10.
--- operacao encerrada ---

1 - Sacar | 2 - Depositar | 3 - Saldo | 0 - Sair
Escolha uma opcao: 1
Valor do saque: abc
Nao foi possivel concluir: Digite um numero maior que zero.
--- operacao encerrada ---

1 - Sacar | 2 - Depositar | 3 - Saldo | 0 - Sair
Escolha uma opcao: 1
Valor do saque: 50
Saque realizado. Retire suas notas.
--- operacao encerrada ---

1 - Sacar | 2 - Depositar | 3 - Saldo | 0 - Sair
Escolha uma opcao: 3
Saldo: R$ 50.00
--- operacao encerrada ---

1 - Sacar | 2 - Depositar | 3 - Saldo | 0 - Sair
Escolha uma opcao: 0
Ate logo.
--- operacao encerrada ---
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Letras no lugar do valor não derrubam o programa
- [ ] Não há `catch` que engole erros
- [ ] A conta não conhece `readline` nem imprime mensagens

## Dica

Junte a escolha das mensagens numa função que recebe `unknown`.

## Pergunta para responder em comentário

Saldo insuficiente é um defeito do programa ou uma situação normal do negócio? Como ficaria `sacar` devolvendo um resultado em vez de lançar?

---

Gabarito: [gabaritos/modulo-15/ex02-caixa-eletronico/](../../gabaritos/modulo-15/ex02-caixa-eletronico/), depois de tentar, não antes.
