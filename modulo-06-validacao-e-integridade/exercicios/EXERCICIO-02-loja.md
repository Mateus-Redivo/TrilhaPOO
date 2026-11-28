# Exercício 02 — Loja (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | validação em setters e construtor, regra de negócio numa segunda classe |

## Objetivo

Praticar validação em duas classes ao mesmo tempo: uma protegendo seus próprios campos, outra aplicando uma regra de negócio que depende do estado da primeira.

## Requisitos

### Classe Produto (pasta `model/`)

Campos (todos `private`, com `_`):

- `_nome` (`string`), regra: não vazio (vazio vira `"Sem nome"`)
- `_preco` (`number`), regra: número finito maior que 0. Valor seguro de partida: `0.01`
- `_quantidadeEmEstoque` (`number`), regra: inteiro e nunca negativo. Valor seguro de partida: `0`

Construtor:

- Recebe os três valores. Preço e estoque são validados passando pelos próprios setters (mesmo padrão do exemplo do módulo). O nome não tem setter, então a regra dele fica dentro do construtor.

Acessores e métodos:

- Getters para os três; setters com validação para `preco` e `quantidadeEmEstoque` (o `nome` só é definido no construtor, sem setter).
- `toString()`.

### Classe Loja (pasta `model/`)

Campos:

- `_nome` (`string`)
- dois campos do tipo `Produto`: `_produto1`, `_produto2`

Construtor:

- Recebe o `nome` da loja e os dois `Produto` já prontos.

Métodos:

- `venderUnidades(produto: Produto, quantidade: number)`: recusa a venda e avisa, sem alterar nada, se `quantidade` não for um inteiro positivo ou se for maior que o estoque disponível do produto. Senão, reduz o estoque do produto em `quantidade` e imprime confirmação com o valor total vendido (`preco * quantidade`, com 2 casas decimais).
- `exibirEstoque()`: mostra os dois produtos.

### Programa TesteLoja (pasta `app/`)

1. Crie dois produtos válidos e uma `Loja` com eles.
2. Exiba o estoque.
3. Venda uma quantidade válida de um produto.
4. Tente vender mais do que existe em estoque e depois uma quantidade negativa (as duas devem ser recusadas).
5. Tente criar um terceiro `Produto` com preço negativo, direto no `TesteLoja`, e mostre que ele nasce com um valor seguro em vez do inválido.
6. Exiba o estoque final.

## Estrutura de pastas

```text
minhas-solucoes/modulo-06/ex02/
  model/
    Produto.ts
    Loja.ts
  app/
    TesteLoja.ts
```

## Exemplo de saída

```text
--- Estoque de Papelaria Central ---
Produto [nome=Caderno, preco=25.9, quantidadeEmEstoque=10]
Produto [nome=Caneta, preco=3.5, quantidadeEmEstoque=100]

Vendidas 4 unidades de Caderno. Total: R$ 103.60
Venda recusada: estoque insuficiente de Caderno (disponivel: 6, pedido: 50).
Venda recusada: quantidade invalida (-3).

Erro: preco invalido (-5). Deve ser maior que zero.
Produto com preco invalido nasceu como: Produto [nome=Borracha, preco=0.01, quantidadeEmEstoque=20]

--- Estoque de Papelaria Central ---
Produto [nome=Caderno, preco=25.9, quantidadeEmEstoque=6]
Produto [nome=Caneta, preco=3.5, quantidadeEmEstoque=100]
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `Produto` nunca aceita `preco <= 0` nem estoque negativo ou decimal, nem pelo construtor nem pelo setter
- [ ] `venderUnidades` recusa vender mais do que o estoque disponível, sem alterar o estoque
- [ ] `venderUnidades` também recusa quantidade negativa ou zero (uma venda de `-3` não pode **aumentar** o estoque)
- [ ] A regra "não pode vender mais do que tem" mora em `Loja`, não dentro de `Produto` (é uma regra sobre a VENDA, não sobre o produto isolado)
- [ ] O passo 5 confirma que o `Produto` com preço inválido nasceu com um valor seguro, não com o valor negativo

## Dica

`venderUnidades` precisa "ler" a quantidade em estoque do produto antes de decidir. Use o getter `produto.quantidadeEmEstoque` para isso, e só depois use o setter para atualizar.

---

Gabarito: [gabaritos/modulo-06/ex02-loja/](../../gabaritos/modulo-06/ex02-loja/), depois de tentar, não antes.
