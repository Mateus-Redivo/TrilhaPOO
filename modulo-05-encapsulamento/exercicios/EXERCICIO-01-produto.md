# Exercício 01 — Produto (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 30 min | `private`, `get`/`set`, `toString()` |

## Objetivo

Criar sua primeira classe encapsulada, sozinho, sem copiar do exemplo.

## Requisitos

### Classe Produto (pasta `model/`)

Atributos (todos `private`, com o `_` na frente):

- `_nome` (`string`)
- `_preco` (`number`)
- `_quantidade` (`number`)

Construtor:

- Receba os três valores como parâmetros.

Métodos:

- `calcularValorTotal()`: retorna `preco * quantidade`
- `vender(qtd: number)`: diminui a quantidade em estoque e imprime mensagem; se não houver quantidade suficiente, imprime aviso e não altera nada (ainda sem validação "de verdade", isso vem no módulo 06)
- `toString()`: devolve os dados formatados
- Getters (`get`) para os três atributos
- Setters (`set`) para `preco` e `quantidade` (sem validação ainda). O nome não ganha setter: um produto não troca de nome depois de criado.

### Programa TesteProduto (pasta `app/`)

1. Crie 2 produtos diferentes.
2. Imprima os dois usando o `toString()` (por exemplo, com `` `${produto}` ``).
3. Venda unidades de um deles e imprima o produto de novo.
4. Tente vender mais do que existe e mostre que o estoque não fica negativo.
5. Imprima o valor total em estoque de cada produto, com 2 casas decimais (`toFixed(2)`).
6. Use os setters para mudar o preço e a quantidade de um produto e imprima de novo.

## Estrutura de pastas

```text
minhas-solucoes/modulo-05/ex01/
  model/
    Produto.ts
  app/
    TesteProduto.ts
```

## Exemplo de saída

```text
=== LOJA ===
Produto [nome=Caderno, preco=25.9, quantidade=10]
Produto [nome=Caneta, preco=3.5, quantidade=100]

Vendidas 4 unidades de Caderno.
Produto [nome=Caderno, preco=25.9, quantidade=6]

Nao ha estoque suficiente de Caderno (disponivel: 6, pedido: 50).

Valor total em estoque de Caderno: R$ 155.40
Valor total em estoque de Caneta: R$ 350.00

Produto [nome=Caneta, preco=4, quantidade=80]
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Atributos `private`: nenhum acesso direto de fora da classe (teste `produto._preco`, leia o erro do `tsc` e apague a linha)
- [ ] Os campos guardados começam com `_` e os acessores têm o nome limpo (`produto.preco`)
- [ ] `produto.nome = "Outro"` é recusado pelo `tsc`, porque `nome` só tem getter (teste, leia o erro e apague)
- [ ] `vender` não deixa a quantidade ficar negativa
- [ ] `toString()` escrito **sem** a palavra `override`

## Dica

Trave no `vender`? Pense em português antes do código: "SE a quantidade pedida for menor ou igual ao estoque, vende; SENÃO, avisa".

---

Gabarito: [gabaritos/modulo-05/ex01-produto/](../../gabaritos/modulo-05/ex01-produto/), depois de tentar, não antes.
