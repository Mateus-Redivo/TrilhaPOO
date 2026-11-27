# Gabarito — Lendo o `tsc`

## Os seis erros

| # | Posição | Código e mensagem do `tsc` | Causa | Correção |
| --- | --- | --- | --- | --- |
| 1 | `(11,28)` | `TS18048: 'produto.desconto' is possibly 'undefined'.` | `desconto` é opcional (`?`): pode não existir, e subtrair `undefined` não faz sentido | `produto.preco - (produto.desconto ?? 0)` |
| 2 | `(14,52)` | `TS2322: Type 'string' is not assignable to type 'number'.` | `preco` é `number`, e `"5,50"` é um texto | `preco: 5.5` |
| 3 | `(15,7)` | `TS2540: Cannot assign to 'codigo' because it is a read-only property.` | `codigo` é `readonly`: só recebe valor na criação | Mudar um campo que pode mudar, como `leite.nome = "Leite integral";` |
| 4 | `(16,7)` | `TS2322: Type '"bebida"' is not assignable to type 'Categoria'.` | `"bebida"` não está entre os três valores permitidos de `Categoria` | Usar um valor permitido, como `"alimento"` |
| 5 | `(17,31)` | `TS2554: Expected 1 arguments, but got 2.` | `precoFinal` declara um único parâmetro e foi chamada com dois | `precoFinal(leite)` |
| 6 | `(18,19)` | `TS2339: Property 'marca' does not exist on type 'Produto'.` | A `interface` `Produto` não tem o campo `marca` | Usar um campo que existe, como `leite.nome` |

O `tsc` mostra a posição como `(linha,coluna)`. O erro 3, por exemplo, está na linha 15, coluna 7.

## As perguntas que amarram o exercício

**1. O programa roda?**

Roda. Com o arquivo ainda quebrado, o `node` apaga os tipos e executa o JavaScript que sobra, sem conferir nada. O resultado são valores estranhos na tela: o primeiro `console.log` imprime `NaN` (a conta `"5,50" - undefined` não dá um número) e o segundo imprime `undefined` (o campo `marca` não existe). Repare também que `leite.codigo = 2` **funcionou** na execução: `readonly` é uma regra do `tsc`, não do Node.

Isso mostra a divisão de trabalho: **o `tsc` conhece as regras (os tipos) e avisa; o `node` só executa**, e não se importa com as regras. Um programa pode ter todos os erros de tipo do mundo e ainda assim rodar, produzindo lixo. Por isso a trilha insiste em verificar antes de executar.

**2. Como consertar o `precoFinal`: (a) tratar dentro da função ou (b) tornar o `desconto` obrigatório?**

Não há uma única resposta certa; o que importa é entender a consequência de cada uma.

- **(a) `produto.desconto ?? 0`** mantém o tipo como está. Quem usa `Produto` continua livre para **omitir** o desconto, e a função cuida do caso. É o mais comum quando "sem desconto" é uma situação normal do problema (como em mercados).
- **(b) tornar `desconto` obrigatório** obriga **todo** código que cria um `Produto` a informar o desconto (mesmo que seja `0`). Faz sentido quando a ausência de desconto seria, na verdade, um esquecimento que você quer que o `tsc` aponte.

A escolha é uma decisão de **modelagem**: o tipo expressa uma regra do problema. É por isso que "tipo primeiro" importa.

## Arquivo corrigido

```ts
interface Produto {
    readonly codigo: number;
    nome: string;
    preco: number;
    desconto?: number;
}

type Categoria = "alimento" | "limpeza" | "higiene";

function precoFinal(produto: Produto): number {
    return produto.preco - (produto.desconto ?? 0);
}

const leite: Produto = { codigo: 1, nome: "Leite", preco: 5.5 };
leite.nome = "Leite integral";
const categoria: Categoria = "alimento";
console.log(precoFinal(leite));
console.log(leite.nome, categoria);
```
