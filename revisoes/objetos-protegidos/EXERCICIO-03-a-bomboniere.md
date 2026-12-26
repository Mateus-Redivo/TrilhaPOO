# Revisão 3 — A bombonière (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | invariante entre métodos, validação, `static final`, `this(...)`, objeto que usa outro |

## Objetivo

Vender produtos com estoque sem deixar nenhum caminho quebrar as regras.

## Requisitos

### Classe Validacoes (pacote `util`)

Classe utilitária com `precoValido(double)` (maior que zero) e `quantidadeValida(int)` (maior que zero).

### Classe Produto (pacote `model`)

- Atributos privados: `nome`, `preco`, `estoque`.
- Construtores `(nome, preco)` e `(nome, preco, estoque)`. O primeiro começa com estoque zero.
- O preço padrão é `PRECO_MINIMO = 1.0`: um preço inválido é recusado com mensagem e fica o mínimo. Estoque inicial negativo vira zero.
- `repor(int quantidade)` e `retirar(int quantidade)`, os dois devolvendo `boolean`.
- Getters; o estoque só muda por `repor` e `retirar`.

### Classe Caixa (pacote `model`)

- Atributo privado `total`.
- `vender(Produto produto, int quantidade)`: se conseguir retirar do estoque, soma `preco * quantidade` ao total e devolve `true`.
- `getTotal()`.

### Classe TesteBomboniere (pacote `app`)

1. Crie pipoca (R$ 18,00, 3 em estoque) e refrigerante (preço `-5`, sem informar estoque).
2. Venda 2 pipocas; tente vender mais 2; tente vender 1 refrigerante.
3. Reponha 10 refrigerantes e venda 4.
4. Imprima o total do caixa e o estoque de cada produto.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/objetos-protegidos/ex03/
  util/
    Validacoes.java
  model/
    Produto.java
    Caixa.java
  app/
    TesteBomboniere.java
```

## Exemplo de saída

```text
Erro: preco invalido para Refrigerante.
2 pipocas: true
Mais 2 pipocas: false
1 refrigerante: false
4 refrigerantes: true
Total: R$ 40.0
Pipoca: 1
Refrigerante: 6
```

## Critérios de aceitação

- [ ] O caixa só soma vendas que saíram do estoque
- [ ] O estoque nunca fica negativo, por nenhum caminho
- [ ] Não existe `setEstoque`
- [ ] `Caixa` não repete a regra do estoque: ela confia no retorno de `retirar`

## Dica

`vender` cabe em um `if` com o resultado de `retirar`. Se você comparar estoque dentro de `Caixa`, está repetindo a regra.

---

Gabarito: [ex03-a-bomboniere](../../gabaritos/revisoes/objetos-protegidos/ex03-a-bomboniere/), depois de tentar, não antes.

Pré-requisito: [Módulo 06 — static e classes utilitárias](../../modulo-06-static-e-classes-utilitarias/).
