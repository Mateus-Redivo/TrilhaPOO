# Revisão 1 — O acervo (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 50 min | `Map`, `filter`, lista `readonly`, comparação por chave |

## Objetivo

Guardar obras sem repetir e consultar o conjunto.

## Requisitos

### Tipo Obra (pasta `types/`)

- `codigo`, `titulo`, `ano`, todos `readonly`.

### Classe Acervo (pasta `model/`)

- Um `Map<string, Obra>` privado, com o código como chave.
- `adicionar(obra): boolean`: recusa código repetido.
- `buscar(codigo): Obra | undefined`.
- `anterioresA(ano): readonly Obra[]`: uma lista nova.
- `get quantidade`.

### Programa TesteAcervo (pasta `app/`)

1. Adicione `P1` "Rio Manso" (1952), `E1` "Maos" (1987) e `F1` "Cais" (2004).
2. Tente adicionar outra obra de código `P1`.
3. Imprima as anteriores a 2000.
4. Busque `F1` e `X9`, tratando o `undefined`.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/dados-e-interacao/ex01/
  types/
    Obra.ts
  model/
    Acervo.ts
  app/
    TesteAcervo.ts
```

## Exemplo de saída

```text
Repetido entrou: false | total: 3

Anteriores a 2000:
P1 - Rio Manso (1952)
E1 - Maos (1987)

F1: Cais
X9: nao encontrado
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O repetido é recusado mesmo com outro título
- [ ] A repetição é detectada com o `Map`, sem percorrer lista
- [ ] `push` na lista devolvida é recusado pelo `tsc`
- [ ] Um código inexistente não quebra o programa

## Dica

Para filtrar os valores de um `Map`, transforme antes em lista: `[...mapa.values()]`.

---

Gabarito: [ex01-o-acervo](../../gabaritos/revisoes/dados-e-interacao/ex01-o-acervo/), depois de tentar, não antes.

Pré-requisito: [Módulo 10 — Igualdade de objetos](../../modulo-10-igualdade-de-objetos/).
