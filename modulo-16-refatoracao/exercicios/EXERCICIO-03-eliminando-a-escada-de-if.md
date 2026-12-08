# Exercício 03 — Eliminando a escada de if (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | polimorfismo no lugar de condicional, classe abstrata |

## Objetivo

Resolver o sinal de problema que o [módulo 12](../../modulo-12-sobrescrita-e-polimorfismo/) apontou.

## Requisitos

Parta de [codigo-inicial-formas/CalculadoraDeFormas.ts](codigo-inicial-formas/CalculadoraDeFormas.ts). A mesma escada decide a área e o perímetro.

1. Rode e guarde a saída.
2. Crie a classe abstrata `Forma` com `get tipo`, `area()` e `perimetro()`, e um `toString()` no formato original.
3. Crie `Circulo` e `Quadrado`.
4. Troque os dois arrays paralelos por um `Forma[]` e compare a saída.
5. Só então acrescente um `Triangulo(3, 4)`, retângulo, sem tocar nas classes existentes. `Math.hypot(a, b)` calcula o terceiro lado.

## Estrutura de pastas

```text
minhas-solucoes/modulo-16/ex03/
  model/
    Forma.ts
    Circulo.ts
    Quadrado.ts
    Triangulo.ts
  app/
    TesteFormas.ts
```

## Exemplo de saída

As três primeiras linhas são as do original; a quarta é o triângulo.

```text
circulo: area=28.27, perimetro=18.85
quadrado: area=16.00, perimetro=16.00
circulo: area=78.54, perimetro=31.42
triangulo: area=6.00, perimetro=12.00
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Não resta nenhum `if` testando o tipo
- [ ] O triângulo não exigiu mudar `Forma`, `Circulo`, `Quadrado` nem o laço

## Dica

Escreva `Forma` e `Circulo` primeiro e confira a primeira linha antes de seguir.

## Para pensar (traga para a aula)

No original, esquecer a segunda escada não gera erro nenhum. O que o `tsc` faz se uma forma nova esquecer `perimetro()`?

---

Gabarito: [gabaritos/modulo-16/ex03-eliminando-a-escada-de-if/](../../gabaritos/modulo-16/ex03-eliminando-a-escada-de-if/), depois de tentar, não antes.
