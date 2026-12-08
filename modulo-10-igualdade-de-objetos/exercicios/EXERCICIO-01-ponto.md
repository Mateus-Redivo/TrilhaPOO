# Exercício 01 — Ponto (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 30 min | referência, comparação por conteúdo, objeto imutável |

## Objetivo

Comprovar a diferença entre "o mesmo objeto" e "objetos com o mesmo conteúdo".

## Requisitos

### Classe Ponto (pasta `model/`)

- `readonly x` e `readonly y`.
- `igualA(outro: Ponto | undefined): boolean`: iguais quando `x` e `y` coincidem. Com `undefined`, devolve `false`.
- `movido(dx: number, dy: number): Ponto`: devolve um ponto **novo**.
- `toString()` no formato `(x, y)`.

### Programa TestePonto (pasta `app/`)

1. Crie `a` e `b` com (3, 4) e `c` com (5, 4).
2. Imprima `a === b`, `a.igualA(b)`, `a.igualA(c)` e `a.igualA(undefined)`.
3. Crie `d` movendo `a` em (2, 0), imprima `a` e `d` e compare `d` com `c`.

## Estrutura de pastas

```text
minhas-solucoes/modulo-10/ex01/
  model/
    Ponto.ts
  app/
    TestePonto.ts
```

## Exemplo de saída

```text
a === b -> false
a.igualA(b) -> true
a.igualA(c) -> false
a.igualA(undefined) -> false
a = (3, 4), d = (5, 4)
d.igualA(c) -> true
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `igualA` compara os dois campos
- [ ] `movido` não altera o ponto original

## Dica

Como os campos são `readonly`, a única forma de "mover" é criar outro objeto.

---

Gabarito: [gabaritos/modulo-10/ex01-ponto/](../../gabaritos/modulo-10/ex01-ponto/), depois de tentar, não antes.
