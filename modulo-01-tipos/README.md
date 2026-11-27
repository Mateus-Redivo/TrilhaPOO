# Módulo 01 — Tipos

Antes de escrever classes, você precisa conhecer a ferramenta que dá nome ao TypeScript: os **tipos**. Um tipo é uma regra que diz que valores um dado aceita. É ele que permite ao `tsc` avisar de um erro **antes** de o programa rodar, e é ele que vai guiar tudo o que construirmos daqui em diante.

Este módulo ensina também uma forma de trabalhar que vamos repetir na trilha inteira: **tipo primeiro**. Antes de escrever o código que faz o trabalho, você descreve os dados com tipos. Só depois constrói as funções (e, nos próximos módulos, as classes) em cima deles.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Declarar variáveis, parâmetros e retornos com tipos (`string`, `number`, `boolean`) e saber quando a inferência dispensa a anotação
- [ ] Criar e usar listas tipadas (`number[]`, `Aluno[]`)
- [ ] Descrever a forma de um objeto com `interface`, usando campos opcionais (`?`) e `readonly`
- [ ] Criar um tipo de valores permitidos (união literal), como `"aprovado" | "reprovado"`
- [ ] Guardar cada tipo em seu próprio arquivo em `types/` e importá-lo com `import type`
- [ ] Ler as mensagens de erro de tipo do `tsc` e consertar o código

## Pré-requisitos

[Módulo 00](../modulo-00-preparacao/) concluído: você verifica (`tsc`) e executa (`node`) arquivos `.ts`.

## Conceito

### Tipo = uma regra sobre os valores

| Tipo | O que aceita | Exemplos |
| --- | --- | --- |
| `string` | texto | `"Ana"`, `'Bruno'`, `` `olá` `` |
| `number` | qualquer número, inteiro ou decimal | `8`, `7.5`, `-3` |
| `boolean` | verdadeiro ou falso | `true`, `false` |

Em TypeScript existe **um único** tipo numérico: `number` serve para inteiros e decimais.

Você declara o tipo depois do nome, com dois pontos:

```ts
const nome: string = "Ana";
let idade: number = 20;
```

Se o valor já deixa o tipo óbvio, o TypeScript **infere** sozinho e você pode omitir a anotação: `const idade = 20` já é um `number`. A regra da trilha:

- **Parâmetros e retornos de funções:** sempre com tipo declarado. É o contrato da função.
- **Variáveis:** só anote quando a inferência não basta, como numa lista que começa vazia (`const notas: number[] = []`).

E uma regrinha de bolso: use `const` por padrão (o nome não pode ser reatribuído) e `let` só quando o valor realmente muda.

### Listas

`number[]` significa "lista de números". `Aluno[]` significa "lista de alunos". O `tsc` confere cada elemento:

```ts
const notas: number[] = [8, 9, 7.5];
notas.push(6);                 // ok
// notas.push("dez");          // erro: "dez" não é um number

for (const nota of notas) {    // percorre a lista, uma nota por vez
    console.log(nota);
}
console.log(notas.length);     // quantidade de elementos
console.log(notas[0]);         // primeiro elemento (os índices começam em 0)
```

Lembre do exercício 03 do módulo 00: se você pedir `notas[10]` numa lista de 4 elementos, o `tsc` não reclama (ele não sabe o tamanho da lista, isso só existe na execução) e o resultado é `undefined`.

### Funções com tipos

```ts
function calcularMedia(notas: number[]): number {
    // ...
}
```

Depois dos parênteses vai o tipo do **retorno**. Quando a função só faz algo e não devolve nada, o retorno é `void`.

### Descrevendo a forma de um objeto: `interface`

Uma `interface` descreve **quais dados** um objeto tem e de que tipo é cada um:

```ts
export interface Aluno {
    readonly nome: string;
    notas: number[];
    observacao?: string;
}
```

- `readonly`: o campo só recebe valor na criação. `aluno.nome = "X"` depois disso é erro no `tsc`.
- `?` (opcional): o campo pode não existir. O tipo dele passa a ser `string | undefined`, e o `tsc` obriga você a **checar antes de usar** (`if (aluno.observacao !== undefined) { ... }`). Para dar um valor padrão, use `??`: `aluno.observacao ?? "sem observacao"`.

Uma `interface` não cria objeto nenhum e não executa nada: ela só descreve. Quem cria o objeto é você, com um literal que respeita a forma:

```ts
const ana: Aluno = { nome: "Ana", notas: [8, 9, 7.5] };
```

> **`interface` ou `type`?** Os dois descrevem formas e, na prática, se parecem muito. A regra da trilha: **`interface` para a forma de um objeto** (e, mais adiante, para contratos de comportamento, no [módulo de interfaces](../modulo-14-interfaces/)) e **`type` para o resto**, como a união abaixo.

### Valores permitidos: união literal

```ts
export type Situacao = "aprovado" | "recuperacao" | "reprovado";
```

Uma variável do tipo `Situacao` só aceita uma dessas três palavras. Errou a digitação, o `tsc` avisa (e até sugere a correção): `Type '"aprovada"' is not assignable to type 'Situacao'. Did you mean '"aprovado"'?`. Isso elimina uma classe inteira de erros que, com `string` solta, só apareceriam com o programa rodando.

### Cada tipo no seu arquivo: `types/` e `import type`

Mesma ideia da separação entre classes (`model/`) e programas (`app/`): **tipo usado em mais de um arquivo mora na própria pasta `types/`, um arquivo por tipo**, com o nome em PascalCase (`Aluno.ts`, `Situacao.ts`). Um tipo pequeno, usado só dentro de um arquivo, pode ficar no topo dele.

Para usar um tipo de outro arquivo:

```ts
import type { Aluno } from "../types/Aluno.ts";
```

Dois detalhes importantes:

1. O `type` depois de `import` avisa: "isto só existe para o `tsc`". Na execução os tipos **desaparecem**, e o Node não encontraria nada para importar. Sem o `type`, o `tsc` já reclama (`TS1484`) e o `node` quebraria com `SyntaxError ... does not provide an export named ...`.
2. O caminho termina em **`.ts`**, sempre. (Se você esquecer, o `tsc` dirá `TS2835` e sugerirá `.js`: ignore a sugestão e use `.ts`.)

### A receita: tipo primeiro

```mermaid
flowchart LR
    T["1. types/<br>descrever os dados"] --> U["2. util/<br>funcoes que usam os tipos"]
    U --> A["3. app/<br>programa que monta e executa"]
```

1. **`types/`**: o que existe no problema? Que dados tem cada coisa? Quais valores são permitidos?
2. **`util/`**: funções que recebem e devolvem esses tipos.
3. **`app/`**: o programa que cria os dados e chama as funções.

Nos próximos módulos o passo 2 passa a ser feito por **classes** (`model/`), mas o passo 1 continua sendo o primeiro.

## Exemplo guiado

O código está em [exemplo/](exemplo/): um boletim de turma.

- [types/Situacao.ts](exemplo/types/Situacao.ts), [types/Aluno.ts](exemplo/types/Aluno.ts), [types/Boletim.ts](exemplo/types/Boletim.ts): os três tipos do problema.
- [util/boletim.ts](exemplo/util/boletim.ts): funções que calculam a média, classificam e geram o boletim.
- [app/TesteBoletim.ts](exemplo/app/TesteBoletim.ts): monta a turma e imprime os boletins.

Roteiro de leitura sugerido:

1. Leia os três arquivos de `types/` primeiro. Só pelos tipos, já dá para saber o que o programa trata.
2. Leia `util/boletim.ts` e repare como cada função só aceita e devolve os tipos declarados.
3. Leia `app/TesteBoletim.ts` e preveja no papel o que será impresso.
4. Verifique e execute, na raiz do repositório, e confira sua previsão:

   ```bash
   npx tsc --noEmit
   node modulo-01-tipos/exemplo/app/TesteBoletim.ts
   ```

   ```text
   === Boletim da turma ===
   Ana: media 8.2 (aprovado)
   Bruno: media 5.2 (recuperacao)
     Observacao: precisa de reforco
   Carla: media 3.0 (reprovado)
   ```

5. **Experimente quebrar**, um de cada vez, rodando `npx tsc --noEmit` e lendo a mensagem:
   - Em `classificar`, troque `"aprovado"` por `"aprovada"`.
   - Em `TesteBoletim.ts`, escreva `aluno.nome = "X";` dentro do `for`.
   - Chame `calcularMedia("8")`.
   - Escreva `aluno.observacao.toUpperCase()` sem checar antes.
   - Tire o `type` de um dos `import type`.
   - Tire o `.ts` do final de um import.

Depois de cada um, desfaça e confirme que o `tsc` volta a ficar em silêncio.

## Exercícios

1. [EXERCICIO-01-ficha-de-produto.md](exercicios/EXERCICIO-01-ficha-de-produto.md) (fixação): tipos de um produto, uma função de preço final e um programa.
2. [EXERCICIO-02-pedido-de-lanchonete.md](exercicios/EXERCICIO-02-pedido-de-lanchonete.md) (aplicação): vários tipos que se combinam, mais um status que avança por etapas.
3. [EXERCICIO-03-lendo-o-tsc.md](exercicios/EXERCICIO-03-lendo-o-tsc.md) (desafio): um arquivo com seis erros de tipo para você ler, explicar e consertar.

## Auto-avaliação

- [ ] Sei explicar o que é um tipo e por que ele desaparece na execução
- [ ] Sei descrever um objeto com `interface`, incluindo um campo opcional e um `readonly`
- [ ] Sei criar um tipo de valores permitidos e dizer qual erro ele evita
- [ ] Sei guardar um tipo em `types/` e importá-lo com `import type` e a extensão `.ts`
- [ ] Sei tratar um campo opcional antes de usá-lo
- [ ] Consigo ler uma mensagem de erro do `tsc` e dizer, em palavras minhas, o que ela quer dizer

## Erros comuns

| Mensagem do `tsc` | O que está acontecendo |
| --- | --- |
| `TS2322: Type 'string' is not assignable to type 'number'` | Você colocou um valor de um tipo onde o tipo declarado é outro |
| `TS2339: Property 'marca' does not exist on type 'Produto'` | O campo não existe na `interface`: erro de digitação, ou faltou declará-lo |
| `TS18048: 'x.desconto' is possibly 'undefined'` | O campo é opcional (`?`) e você o usou sem checar antes. Cheque com `if` ou use `??` |
| `TS2540: Cannot assign to 'codigo' because it is a read-only property` | O campo é `readonly`: só recebe valor na criação do objeto |
| `TS2554: Expected 1 arguments, but got 2` | A função declara um parâmetro, e você passou dois |
| `TS1484: 'Aluno' is a type and must be imported using a type-only import` | Faltou o `type` no `import` de um tipo |
| `TS2835: Relative import paths need explicit file extensions` | Faltou a extensão no caminho do `import`. Escreva `.ts` (o `tsc` sugere `.js`, ignore) |
| O `tsc` acusa erro, mas o `node` roda | Esperado: o `node` apaga os tipos sem conferi-los. Verifique sempre com o `tsc` antes |

---

Anterior: [Módulo 00](../modulo-00-preparacao/) | Próximo: [Módulo 02 — Por que POO?](../modulo-02-por-que-poo/)
