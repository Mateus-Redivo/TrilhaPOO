# Exercício 01 — Recibo de compra (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 40 min | extração de função, não repetir código |

## Objetivo

Fazer a primeira refatoração só com funções, sem criar classe.

## Requisitos

Parta de [codigo-inicial-recibo/ReciboDeCompra.ts](codigo-inicial-recibo/ReciboDeCompra.ts).

1. Rode o original e guarde a saída.
2. Extraia `calcularSubtotal(preco: number, quantidade: number): number`.
3. Extraia também a impressão da linha, numa função que devolve o subtotal para a soma.
4. Rode e compare com a saída guardada.

## Estrutura de pastas

```text
minhas-solucoes/modulo-16/ex01/
  app/
    ReciboDeCompra.ts
```

## Exemplo de saída

É a mesma antes e depois.

```text
=== RECIBO ===

Caderno x3 = R$ 38.70
Caneta x5 = R$ 12.50
Mochila x1 = R$ 89.90

Total: R$ 141.10
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A conta `preco * quantidade` aparece uma única vez
- [ ] Não há variáveis numeradas
- [ ] A saída é idêntica à do original

## Dica

Faça um passo de cada vez: primeiro o subtotal, rode, depois a linha.

---

Gabarito: [gabaritos/modulo-16/ex01-recibo-de-compra/](../../gabaritos/modulo-16/ex01-recibo-de-compra/), depois de tentar, não antes.
