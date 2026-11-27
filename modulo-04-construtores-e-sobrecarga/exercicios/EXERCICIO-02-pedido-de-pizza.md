# Exercício 02 — Pedido de pizza (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 45 min | parâmetros com valor padrão, união literal, construtor que recebe outros objetos |

## Objetivo

Praticar valores padrão no construtor e ver um construtor recebendo objetos de outra classe como parâmetro. Aqui você escolhe a ferramenta certa: pense por que valor padrão basta e sobrecarga seria exagero.

## Requisitos

### Tipo Tamanho (pasta `types/`)

Crie `types/Tamanho.ts` com uma união literal que aceita só `"pequena"`, `"media"` e `"grande"`. Importe-o com `import type`.

### Classe Pizza (pasta `model/`)

Atributos:

- `sabor` (`string`)
- `tamanho` (`Tamanho`)
- `quantidadeFatias` (`number`): calculada a partir do tamanho: pequena = 4, media = 6, grande = 8

Um único construtor, com valores padrão nos dois parâmetros, que permita estes três jeitos de criar:

- `new Pizza("Calabresa", "grande")`: recebe os dois, calcula `quantidadeFatias` a partir do `tamanho`.
- `new Pizza("Marguerita")`: recebe só o sabor; `tamanho` vira `"media"`.
- `new Pizza()`: sem argumentos; `sabor` vira `"Mussarela"`, `tamanho` vira `"media"`.

Métodos:

- `exibirDados(): void`: imprime sabor, tamanho e quantidade de fatias.
- `obterQuantidadeFatias(): number`: devolve a quantidade de fatias (veja a dica).

### Classe Pedido (pasta `model/`)

Atributos:

- `numeroDoPedido` (`number`)
- dois atributos do tipo `Pizza`: `pizza1`, `pizza2`

Construtor:

- Recebe o número do pedido e as duas pizzas já prontas (criadas antes, fora do `Pedido`).

Métodos:

- `calcularTotalDeFatias(): number`: retorna a soma de `quantidadeFatias` das duas pizzas.
- `exibirPedido(): void`: imprime o número do pedido e chama `exibirDados()` das duas pizzas.

### Programa TestePedido (pasta `app/`)

1. Crie uma `Pizza` de cada um dos 3 jeitos (3 pizzas diferentes).
2. Monte um `Pedido` com duas dessas pizzas.
3. Exiba o pedido completo.
4. Mostre o total de fatias do pedido.
5. Num comentário, ao lado de cada `new Pizza(...)`, explique quais valores padrão foram usados.

## Estrutura de pastas

```text
minhas-solucoes/modulo-04/ex02/
  types/
    Tamanho.ts
  model/
    Pizza.ts
    Pedido.ts
  app/
    TestePedido.ts
```

## Exemplo de saída

```text
Pedido #1001:
Pizza: Calabresa | Tamanho: grande | Fatias: 8
Pizza: Marguerita | Tamanho: media | Fatias: 6

Total de fatias no pedido: 14
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A classe `Pizza` tem um único `constructor`, sem assinaturas de sobrecarga
- [ ] `Tamanho` está em `types/` e `new Pizza("Calabresa", "enorme")` é recusado pelo `tsc` (teste e apague depois)
- [ ] `quantidadeFatias` é calculada corretamente a partir do `tamanho`, nos 3 jeitos de criar
- [ ] `Pedido` recebe as `Pizza` já prontas no construtor, sem criar nenhuma `Pizza` sozinho
- [ ] `calcularTotalDeFatias()` soma corretamente as fatias das duas pizzas do pedido

## Dica

Para `calcularTotalDeFatias()` funcionar, `Pizza` precisa de um método que devolva `quantidadeFatias` para quem pedir. Isso não é um "getter" no sentido formal do [módulo 05](../../modulo-05-encapsulamento/) (ainda não vimos a convenção de getters), é só um método comum que faz `return this.quantidadeFatias;`. Sem ele, `Pedido` não tem como "ver" dentro da `Pizza`.

Para calcular as fatias, um `switch (tamanho)` com os três valores de `Tamanho` basta: como o tipo só aceita esses três, não existe "tamanho inesperado" para tratar.

---

Gabarito: [gabaritos/modulo-04/ex02-pedido-de-pizza/](../../gabaritos/modulo-04/ex02-pedido-de-pizza/), depois de tentar, não antes.
