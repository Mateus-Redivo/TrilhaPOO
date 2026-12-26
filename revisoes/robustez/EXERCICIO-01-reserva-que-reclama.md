# Revisão 1 — A reserva que reclama (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 1h | erros próprios, `throw`, `try`/`catch`/`finally`, `unknown` no `catch`, `cause` |

## Objetivo

Trocar o `false` que ninguém olha por um erro que diz o que aconteceu.

## Requisitos

### Erros (pasta `exception/`)

- `LotacaoError`: guarda `restantes`.
- `ReservaError`: erro de mais alto nível, que leva o original em `cause`.

### Classe Turno (pasta `model/`)

- Vagas recebidas no construtor.
- `reservar(n)`: quantidade que não é inteiro positivo lança `RangeError`; maior que o restante lança `LotacaoError`.

### Programa TesteReserva (pasta `app/`)

1. Uma função `reservarParaEscola(turno, escola, n)` chama `reservar` e, em caso de `LotacaoError`, lança `ReservaError` com a escola na mensagem e o erro original em `cause`. Qualquer outro erro é relançado.
2. Outra função, `tentar`, trata `ReservaError` e `RangeError`, relança o resto e mostra as vagas no `finally`.
3. Com 30 vagas: 20, depois 15, depois 0 e depois 10.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/robustez/ex01/
  exception/
    LotacaoError.ts
    ReservaError.ts
  model/
    Turno.ts
  app/
    TesteReserva.ts
```

## Exemplo de saída

```text
Escola Sol: 20 vaga(s) reservada(s)
Vagas: 10
Nao foi possivel reservar para Escola Mar: restam 10 vaga(s).
Vagas: 10
Quantidade invalida: 0
Vagas: 10
Escola Rio: 10 vaga(s) reservada(s)
Vagas: 0
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Uma reserva que falha não muda as vagas
- [ ] Todo `catch` confere o tipo com `instanceof` antes de usar o erro
- [ ] Nenhum erro desconhecido é engolido
- [ ] A causa original continua acessível

## Dica

O segundo argumento de `super` em um erro é um objeto: `{ cause: erro }`.

---

Gabarito: [ex01-reserva-que-reclama](../../gabaritos/revisoes/robustez/ex01-reserva-que-reclama/), depois de tentar, não antes.

Pré-requisito: [Módulo 16 — Refatoração](../../modulo-16-refatoracao/).
