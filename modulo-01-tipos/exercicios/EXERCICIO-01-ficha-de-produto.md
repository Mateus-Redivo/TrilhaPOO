# Exercício 01 — Ficha de produto (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 30 min | `interface`, união literal, campo opcional, `readonly`, `import type`, função tipada |

## Objetivo

Praticar a receita **tipo primeiro**: descrever os dados de um produto com tipos, escrever funções que os usam e montar um programa. Ainda sem classes.

## Requisitos

Trabalhe em `minhas-solucoes/modulo-01/ex01/`, com as pastas `types/`, `util/` e `app/`.

### Passo 1: os tipos (pasta `types/`)

- `Categoria.ts`: uma união literal com três valores permitidos: `"alimento"`, `"limpeza"` e `"higiene"`.
- `Produto.ts`: uma `interface` com
  - `codigo` (`number`, **somente leitura**),
  - `nome` (`string`),
  - `preco` (`number`),
  - `categoria` (do tipo `Categoria`),
  - `desconto` (`number`, **opcional**): percentual de 0 a 100. Se não existir, o produto não tem desconto.

### Passo 2: as funções (arquivo `util/produtos.ts`)

- `precoFinal(produto: Produto): number`: devolve o preço já com o desconto aplicado. Sem desconto, devolve o preço normal. (Dica: `produto.desconto ?? 0` dá o valor do desconto, ou `0` se ele não existir.)
- `descreverProduto(produto: Produto): string`: devolve um texto como `#2 Detergente (limpeza): R$ 2.70`, usando o preço final com duas casas decimais (`.toFixed(2)`).

### Passo 3: o programa (arquivo `app/TesteProdutos.ts`)

1. Crie uma lista `Produto[]` com **quatro** produtos: pelo menos dois com desconto e pelo menos um sem.
2. Percorra a lista com `for...of`, imprimindo a descrição de cada produto.
3. No fim, imprima o total da compra (a soma dos preços finais).

## Estrutura de pastas

```text
types/
  Categoria.ts
  Produto.ts
util/
  produtos.ts
app/
  TesteProdutos.ts
```

## Exemplo de saída

Com os produtos "Leite" (5,50), "Detergente" (3,00 com 10% de desconto), "Sabonete" (2,50) e "Arroz 5kg" (28,00 com 25% de desconto):

```text
#1 Leite (alimento): R$ 5.50
#2 Detergente (limpeza): R$ 2.70
#3 Sabonete (higiene): R$ 2.50
#4 Arroz 5kg (alimento): R$ 21.00
Total da compra: R$ 31.70
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem nenhum erro
- [ ] Cada tipo está no seu próprio arquivo em `types/` e é importado com `import type` e extensão `.ts`
- [ ] `Categoria` é uma união literal, não uma `string` solta
- [ ] `desconto` é opcional e `codigo` é `readonly`
- [ ] Todas as funções têm parâmetros e retorno com tipo declarado
- [ ] Um produto sem desconto sai com o preço normal
- [ ] Se você escrever `categoria: "bebida"` em um produto, o `tsc` recusa (teste, depois desfaça)

## Dica

Escreva e verifique **na ordem dos passos**: crie os tipos, rode o `tsc`, e só então escreva as funções. Os tipos vão guiar você: se esquecer um campo ou errar um nome, o `tsc` avisa na hora.

---

Gabarito: [gabaritos/modulo-01/ex01-ficha-de-produto/](../../gabaritos/modulo-01/ex01-ficha-de-produto/), depois de tentar, não antes.
