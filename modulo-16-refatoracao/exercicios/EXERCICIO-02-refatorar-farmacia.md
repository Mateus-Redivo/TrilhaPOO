# Exercício 02 — Refatorar a farmácia (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h30 | extração de classe, constantes, `reduce` |

## Objetivo

Transformar em POO um programa que funciona, sem alterar a saída.

## Requisitos

Parta de [codigo-inicial/Farmacia.ts](codigo-inicial/Farmacia.ts). Rode-o e guarde a saída antes de qualquer mudança.

Responda num comentário no topo do seu programa:

1. Que bloco está repetido?
2. Que variáveis estão numeradas?
3. Que números mágicos existem e o que significam?

### Classe ItemVenda (pasta `model/`)

- Nome, preço, quantidade e se é genérico.
- `subtotal()`, `desconto()` e `total()`.
- A regra de desconto (20% para genérico; senão 10% acima de 100; senão zero) escrita uma vez, com constantes nomeadas.
- `toString()` no formato da linha original.

### Programa Farmacia (pasta `app/`)

- Cria os itens numa lista, imprime cada um e o total.
- Um quarto item deve custar uma linha.

## Estrutura de pastas

```text
minhas-solucoes/modulo-16/ex02/
  model/
    ItemVenda.ts
  app/
    Farmacia.ts
```

## Exemplo de saída

É a mesma antes e depois.

```text
=== FARMACIA BEM BARATA ===

Dipirona x3: R$ 20.40 (desconto R$ 5.10)
Vitamina C x4: R$ 162.00 (desconto R$ 18.00)
Protetor solar x1: R$ 60.00 (desconto R$ 0.00)

Total da venda: R$ 242.40
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A regra de desconto existe num lugar só
- [ ] Não há variáveis numeradas nem números soltos
- [ ] A saída é idêntica à do original

## Dica

Crie a classe, use-a num item só, compare a saída e então troque os outros.

## Desafio extra (opcional)

Crie uma classe `Venda` que guarda os itens e calcula o total. Se surgir um desconto para idosos, quantos arquivos você tocaria?

---

Gabarito: [gabaritos/modulo-16/ex02-refatorar-farmacia/](../../gabaritos/modulo-16/ex02-refatorar-farmacia/), depois de tentar, não antes.
