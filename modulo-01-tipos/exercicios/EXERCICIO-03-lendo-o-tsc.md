# Exercício 03 — Lendo o `tsc` (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 30 min | leitura de erros de tipo, `readonly`, opcional, união literal, tipos × execução |

## Objetivo

Aprender a **ler** o `tsc`. Neste exercício você recebe um arquivo com seis erros de tipo. Para cada um, você prevê a mensagem, confere com a do `tsc`, explica a causa e conserta.

## O arquivo

Crie `minhas-solucoes/modulo-01/ex03/quebrado.ts` com exatamente este conteúdo:

```ts
interface Produto {
    readonly codigo: number;
    nome: string;
    preco: number;
    desconto?: number;
}

type Categoria = "alimento" | "limpeza" | "higiene";

function precoFinal(produto: Produto): number {
    return produto.preco - produto.desconto;
}

const leite: Produto = { codigo: 1, nome: "Leite", preco: "5,50" };
leite.codigo = 2;
const categoria: Categoria = "bebida";
console.log(precoFinal(leite, 10));
console.log(leite.marca);
```

## O que fazer

1. **Antes de rodar o `tsc`**, leia o arquivo linha por linha e escreva em que linhas você acha que há erro e qual é o problema de cada uma.
2. Rode `npx tsc --noEmit`. Anote, para cada erro, a **linha**, o **código** (`TSxxxx`) e a **mensagem**. Compare com a sua previsão.
3. Conserte os seis erros **sem apagar nenhuma linha**: altere o uso (o valor, o nome, o número de argumentos), não os tipos. A exceção é o erro da função `precoFinal`, que pode ser resolvido de duas formas diferentes (veja as perguntas).
4. Confirme que o `tsc` ficou em silêncio e que o programa roda.

## As perguntas que amarram o exercício

1. Volte ao arquivo **quebrado** (ou rode o original de novo) e execute `node minhas-solucoes/modulo-01/ex03/quebrado.ts`. O programa roda? O que ele imprime? O que isso mostra sobre a diferença entre o que o `tsc` sabe e o que o `node` faz?
2. O erro da função `precoFinal` pode ser consertado de duas formas: (a) tratando o desconto ausente dentro da função, ou (b) mudando o tipo `Produto` para que o `desconto` seja obrigatório. **Qual você escolheria? O que cada escolha muda para quem usa a função?**

## Critérios de aceitação

- [ ] As previsões foram escritas **antes** de rodar o `tsc`
- [ ] Os seis erros estão anotados com linha, código e mensagem
- [ ] Cada causa está explicada com suas palavras, não copiada da mensagem
- [ ] O arquivo corrigido passa em `npx tsc --noEmit` e nenhuma linha foi removida
- [ ] As duas perguntas finais estão respondidas

## Dica

Um erro do `tsc` sempre diz **onde** (arquivo, linha e coluna) e **o quê** (o que ele esperava e o que encontrou). Leia a mensagem inteira, com calma, antes de mexer no código.

---

Gabarito: [gabaritos/modulo-01/ex03-lendo-o-tsc/](../../gabaritos/modulo-01/ex03-lendo-o-tsc/), depois de tentar, não antes.
