# Revisão 1 — A ficha da obra (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 40 min | `interface`, união literal, listas tipadas, funções, `import type` |

## Objetivo

Descrever os dados de um acervo com tipos antes de escrever qualquer função.

## Requisitos

### Tipo Obra (pasta `types/`)

- `titulo` (texto), `artista` (texto), `ano` (número).
- `tipo`: só aceita `"pintura"`, `"escultura"` ou `"fotografia"`.
- `emExposicao` (sim ou não).

### Programa fichas (pasta `app/`)

1. Monte uma lista com três obras: "Rio Manso" (Lucia Prado, 1952, pintura, exposta), "Maos" (Davi Leal, 1987, escultura, guardada) e "Cais" (Nina Sa, 2004, fotografia, exposta).
2. Escreva a função `descrever(obra: Obra): string`.
3. Escreva a função `contarExpostas(obras: Obra[]): number`.
4. Imprima a descrição de cada obra e o total de expostas.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/fundamentos/ex01/
  types/
    Obra.ts
  app/
    fichas.ts
```

## Exemplo de saída

```text
Rio Manso, de Lucia Prado (1952) - pintura, em exposicao
Maos, de Davi Leal (1987) - escultura, guardada
Cais, de Nina Sa (2004) - fotografia, em exposicao
Expostas: 2
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Trocar o `tipo` de uma obra por `"gravura"` é recusado pelo `tsc`
- [ ] As duas funções têm parâmetros e retorno tipados
- [ ] O tipo é importado com `import type`

## Dica

Comece pelo arquivo de `types/`. Com ele pronto, o editor passa a completar os campos para você.

---

Gabarito: [ex01-ficha-da-obra](../../gabaritos/revisoes/fundamentos/ex01-ficha-da-obra/), depois de tentar, não antes.

Pré-requisito: [Módulo 03 — Classes e objetos](../../modulo-03-classes-e-objetos/).
