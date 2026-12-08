# Exercício 01 — Instrumentos musicais (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 40 min | assinaturas de sobrecarga, sobrescrita, lista polimórfica |

## Objetivo

Usar sobrecarga e sobrescrita na mesma hierarquia e identificar cada chamada.

## Requisitos

### Classe Instrumento (pasta `model/`)

- `readonly nome: string`.
- `tocar()`: imprime que o instrumento está tocando.
- `afinar()` e `afinar(nivel: number)`: duas assinaturas e uma implementação.

### Classes Violao e Bateria (pasta `model/`)

- Estendem `Instrumento` e sobrescrevem `tocar()`.
- Sem construtor próprio.

### Programa TesteInstrumentos (pasta `app/`)

1. Crie um violão e uma bateria.
2. Chame `afinar()` e `afinar(5)` no violão, com um comentário dizendo quem decide a forma da chamada.
3. Chame `tocar()` nos dois, com um comentário dizendo quando a versão é escolhida.
4. Percorra um `Instrumento[]` com os dois, num laço só.

## Estrutura de pastas

```text
minhas-solucoes/modulo-12/ex01/
  model/
    Instrumento.ts
    Violao.ts
    Bateria.ts
  app/
    TesteInstrumentos.ts
```

## Exemplo de saída

```text
Violao classico afinado no padrao.
Violao classico afinado no nivel 5.
Violao classico esta sendo dedilhado.
Bateria acustica esta sendo batucada.

--- Lista polimorfica ---
Violao classico esta sendo dedilhado.
Bateria acustica esta sendo batucada.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `afinar` tem um único corpo
- [ ] As filhas usam `override` em `tocar`
- [ ] O laço não usa `instanceof`

## Dica

As assinaturas de sobrecarga terminam em `;`, sem chaves.

---

Gabarito: [gabaritos/modulo-12/ex01-instrumentos/](../../gabaritos/modulo-12/ex01-instrumentos/), depois de tentar, não antes.
