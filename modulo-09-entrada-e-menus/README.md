# Módulo 09 — Entrada de dados e menus

Com listas dominadas, falta o último pedaço de um sistema de terminal: ler o que a pessoa digita e repetir um menu até ela sair. Aqui aparece uma ideia nova e importante do JavaScript, a espera assíncrona.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Ler dados do teclado com `readline` e `await`
- [ ] Converter texto em número sem aceitar lixo
- [ ] Montar um menu com `while` e `switch`
- [ ] Separar quem pergunta (menu) de quem guarda e decide (classes)

## Pré-requisitos

[Módulo 08](../modulo-08-colecoes/) concluído.

## Conceito

### Ler do teclado

O Node traz um leitor de linhas pronto:

```ts
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const nome = await rl.question("Nome: ");   // Espera a pessoa apertar Enter
console.log(`Ola, ${nome}!`);
rl.close();                                 // Sem isso o programa não termina
```

### Promise, `await` e `async`

Digitar leva tempo, e o Node não fica travado esperando. `rl.question` devolve uma **Promise**: a promessa de um valor que chega depois, como a senha de uma lanchonete. `await` significa "espere o pedido ficar pronto e me entregue o conteúdo".

```ts
const resposta = rl.question("Nome: ");          // Promise<string>: só a senha
const nome = await rl.question("Nome: ");        // string: o pedido
```

Um método que usa `await` por dentro precisa ser `async`, e passa a devolver uma Promise também. Quem o chama usa `await` de novo:

```ts
async lerTexto(pergunta: string): Promise<string> {
    return (await this._rl.question(pergunta)).trim();
}
```

> **Novidade do JavaScript 2022:** o `await` pode ser usado direto no arquivo, fora de qualquer função (`await` de topo). É o que o `Main.ts` deste módulo faz.

### Texto não é número

Tudo o que se digita chega como `string`. A conversão tem armadilhas:

| Entrada | `Number(texto)` | `parseInt(texto)` |
| --- | --- | --- |
| `"25"` | `25` | `25` |
| `"abc"` | `NaN` | `NaN` |
| `""` | `0` | `NaN` |
| `"12abc"` | `NaN` | `12` |

A trilha usa `Number`, trata o texto vazio à parte e confere com `Number.isInteger`. Se não passar, pergunta de novo:

```ts
while (true) {
    const texto = (await rl.question("Idade: ")).trim();
    const numero = texto === "" ? NaN : Number(texto);
    if (Number.isInteger(numero) && numero >= 0) {
        return numero;
    }
    console.log("Erro: digite um numero valido.");
}
```

### A anatomia de um sistema de terminal

Quase todo sistema interativo segue este desenho:

```mermaid
flowchart TD
    A["Exibir menu"] --> B["Ler a opção"]
    B --> C{"switch"}
    C -->|"1"| D["Cadastrar: ler dados,<br>criar objeto, guardar"]
    C -->|"2"| E["Remover: escolher<br>o número"]
    C -->|"3"| F["Listar"]
    C -->|"0"| G["Sair"]
    D --> A
    E --> A
    F --> A
```

Repare no papel de cada parte: o `Teclado` pergunta, a `Academia` guarda, o `Main` só conduz a conversa.

> **Cheiro de código.** Seus programas já são grandes o bastante para você se repetir: o mesmo "escolher um número da lista" aparece em várias opções do menu. Isso se chama **duplicação** e é assunto do [módulo 16](../modulo-16-refatoracao/). Por enquanto, só aprenda a enxergar.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [util/Teclado.ts](exemplo/util/Teclado.ts): leitura validada de texto e de inteiro.
- [model/Academia.ts](exemplo/model/Academia.ts): guarda os alunos, sem saber que existe menu.
- [model/Aluno.ts](exemplo/model/Aluno.ts) e [types/Plano.ts](exemplo/types/Plano.ts): o dado cadastrado.
- [app/Main.ts](exemplo/app/Main.ts): o menu que amarra tudo.

```bash
npx tsc --noEmit
node modulo-09-entrada-e-menus/exemplo/app/Main.ts
```

Roteiro de leitura:

1. No `Main`, veja que cada opção do menu virou uma função.
2. Siga um cadastro: em que ponto os dados viram um `Aluno`?
3. Por que `listar` não é `async` e `remover` é?
4. Experimente: digite uma letra onde se espera um número e depois um número fora da faixa. Para sair à força, use `Ctrl+C`.

O `npm run verificar` pula os programas que importam `node:readline`, porque eles ficariam esperando o teclado.

### Experimente quebrar

| Sabotagem | O que acontece |
| --- | --- |
| Guardar o texto num número: `const idade: number = await rl.question("")` | `TS2322: Type 'string' is not assignable to type 'number'.` |
| Esquecer o `await`: `const idade: number = teclado.lerInteiro(...)` | `TS2322: Type 'Promise<number>' is not assignable to type 'number'.` |
| Usar `await` numa função sem `async` | `TS1308: 'await' expressions are only allowed within async functions and at the top levels of modules.` |
| Declarar `async` com retorno `string` em vez de `Promise<string>` | `TS1064: The return type of an async function or method must be the global Promise<T> type. Did you mean to write 'Promise<string>'?` |

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-09/exNN/`.

1. [EXERCICIO-01-ficha-de-aluno.md](exercicios/EXERCICIO-01-ficha-de-aluno.md) (fixação): leitura validada, sem menu.
2. [EXERCICIO-02-agenda-de-contatos.md](exercicios/EXERCICIO-02-agenda-de-contatos.md) (aplicação): seu primeiro cadastro completo.
3. [EXERCICIO-03-lista-de-tarefas.md](exercicios/EXERCICIO-03-lista-de-tarefas.md) (desafio): cadastro com atualização de um item.

## Auto-avaliação

- [ ] Sei explicar o que o `await` faz
- [ ] Sei ler um inteiro sem aceitar texto, vazio ou decimal
- [ ] Construí um menu com `while` e `switch` do zero
- [ ] Minhas classes de domínio não fazem perguntas

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| Aparece `Promise { <pending> }` | Faltou o `await`: você imprimiu a promessa, não o valor |
| O programa não termina | Faltou o `rl.close()` |
| Enter vazio vira `0` | `Number("")` é `0`. Trate o vazio antes de converter |
| Chamar uma função `async` sem `await` no menu | O menu reaparece no meio das perguntas |
| `case 1` nunca executa | A opção é um texto e o `case` é um número, ou o contrário |

---

Anterior: [Módulo 08 — Coleções](../modulo-08-colecoes/) | Próximo: [Módulo 10 — Igualdade de objetos](../modulo-10-igualdade-de-objetos/)
