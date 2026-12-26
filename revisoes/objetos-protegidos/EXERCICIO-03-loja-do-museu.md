# Revisão 3 — A loja do museu (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | invariante entre métodos, validação, `static readonly`, `as const`, objeto que usa outro |

## Objetivo

Vender com estoque sem deixar nenhum caminho quebrar as regras.

## Requisitos

### Constantes (pasta `util/`)

- `LIMITES`, declarado com `as const`: `precoMinimo: 1` e `maximoPorVenda: 5`.

### Classe Produto (pasta `model/`)

- Recebe nome, preço e estoque (padrão zero).
- Preço inválido (`NaN` ou menor que o mínimo) é recusado com mensagem e fica o mínimo. Estoque inicial inválido vira zero.
- `repor(n): boolean` e `retirar(n): boolean`.
- `get nome`, `get preco`, `get estoque`. O estoque só muda por `repor` e `retirar`.

### Classe Caixa (pasta `model/`)

- `vender(produto, quantidade): boolean`: recusa mais que o máximo por venda; se conseguir retirar do estoque, soma ao total.
- `get total`.

### Programa TesteLoja (pasta `app/`)

1. Crie o cartão-postal (R$ 4, 6 no estoque) e o catálogo (preço `-5`, sem estoque).
2. Venda 6 postais, depois 5, depois 2; tente vender 1 catálogo.
3. Reponha 10 catálogos e venda 3.
4. Imprima o total e os estoques.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/objetos-protegidos/ex03/
  util/
    limites.ts
  model/
    Produto.ts
    Caixa.ts
  app/
    TesteLoja.ts
```

## Exemplo de saída

```text
Erro: preco invalido para Catalogo.
6 postais: false
5 postais: true
2 postais: false
1 catalogo: false
3 catalogos: true
Total: R$ 23.00
Cartao-postal: 1
Catalogo: 7
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O caixa só soma vendas que saíram do estoque
- [ ] O estoque nunca fica negativo
- [ ] `Caixa` não compara quantidade com estoque

## Dica

`vender` usa o retorno de `retirar`. Se o `Caixa` olhar o estoque, a regra ficou em dois lugares.

---

Gabarito: [ex03-loja-do-museu](../../gabaritos/revisoes/objetos-protegidos/ex03-loja-do-museu/), depois de tentar, não antes.

Pré-requisito: [Módulo 07 — static e classes utilitárias](../../modulo-07-static-e-classes-utilitarias/).
