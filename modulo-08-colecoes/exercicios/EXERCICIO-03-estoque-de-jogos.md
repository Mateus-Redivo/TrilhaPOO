# Exercício 03 — Estoque de jogos (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h | `Map`, `Set`, filtro, dois tipos de falha |

## Objetivo

Um estoque que busca pelo título e diferencia dois problemas: o jogo que não existe e o jogo que existe mas acabou.

## Requisitos

### Classe Jogo (pasta `model/`)

- Campos `readonly`: `titulo`, `genero` e `preco`.
- Campo `private _quantidade`, com `get quantidade`.
- `retirarUnidade(): boolean`: devolve `false` se a quantidade for 0. Senão diminui 1 e devolve `true`.
- `toString()`.

### Classe Estoque (pasta `model/`)

Campo: um `Map<string, Jogo>` em que a chave é o título.

Métodos:

- `adicionar(jogo: Jogo)`
- `calcularValorTotal(): number`: soma de preço vezes quantidade.
- `listarPorGenero(genero: string): Jogo[]`
- `listarGeneros(): string[]`: sem repetição.
- `venderUnidade(titulo: string)`: imprime "Jogo nao encontrado", "Sem estoque" ou a confirmação.

### Programa TesteEstoque (pasta `app/`)

1. Adicione Corrida Extrema (Corrida, 99.9, 5), Velocidade Maxima (Corrida, 79.9, 0), Aventura Epica (Aventura, 129.9, 3), Puzzle Mental (Puzzle, 39.9, 10) e Corrida Noturna (Corrida, 89.9, 2).
2. Mostre o valor total e os gêneros.
3. Liste os jogos de Corrida.
4. Venda um jogo com estoque, um sem estoque e um que não existe.

## Estrutura de pastas

```text
minhas-solucoes/modulo-08/ex03/
  model/
    Jogo.ts
    Estoque.ts
  app/
    TesteEstoque.ts
```

## Exemplo de saída

```text
Valor total do estoque: R$ 1468.00
Generos: Corrida, Aventura, Puzzle

--- Jogos de Corrida ---
Corrida Extrema | Corrida | R$ 99.90 | qtd: 5
Velocidade Maxima | Corrida | R$ 79.90 | qtd: 0
Corrida Noturna | Corrida | R$ 89.90 | qtd: 2

--- Vendas ---
Vendida 1 unidade de Corrida Extrema. Restam: 4
Sem estoque de Velocidade Maxima
Jogo nao encontrado: Jogo Inexistente
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A venda busca com `get`, sem percorrer a coleção
- [ ] "Não encontrado" e "sem estoque" são mensagens diferentes
- [ ] A quantidade nunca fica negativa, e quem garante é o `Jogo`

## Dica

`[...mapa.values()]` transforma os valores do `Map` numa lista, e aí `filter` e `map` funcionam.

---

Gabarito: [gabaritos/modulo-08/ex03-estoque-de-jogos/](../../gabaritos/modulo-08/ex03-estoque-de-jogos/), depois de tentar, não antes.
