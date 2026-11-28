# Módulo 05 — Encapsulamento

Desde o módulo 03 seus atributos são `private`, e o único jeito de ler um deles de fora era um método que você inventava (como `exibirDados()`). Agora vamos formalizar isso: o atributo continua escondido, e a classe oferece uma **porta de entrada e de saída** com nome e regras bem definidos, os *getters* e *setters*. Você também vai fazer o objeto virar texto com `toString()` e descobrir o que o `private` garante (e o que não garante) quando o programa roda no Node. A validação dos valores, ainda não: é assunto do próximo módulo.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Explicar o que é encapsulamento e por que os atributos são `private`
- [ ] Escrever getters e setters com `get` e `set`
- [ ] Criar uma propriedade só de leitura e uma propriedade calculada
- [ ] Escrever `toString()` e saber quando ele é chamado (e quando não é)
- [ ] Explicar a diferença entre `private` e `#campo`
- [ ] Reconhecer os erros do `tsc` ligados a acesso e a getters

## Pré-requisitos

[Módulo 04](../modulo-04-construtores-e-sobrecarga/) concluído: você já escreve classes com construtor, valores padrão e fábricas. Do [módulo 02](../modulo-02-por-que-poo/) você vai lembrar do aviso de que o `private` é uma regra do `tsc`; aqui ele é resolvido.

## Conceito

### O problema: dados desprotegidos

Imagine que `idade` fosse um campo aberto, como era num registro do módulo 02:

```ts
maria.idade = -50;   // e nada impede
```

Num programa com milhares de linhas, descobrir QUEM estragou o dado é um pesadelo. O encapsulamento resolve invertendo o controle: **o próprio objeto é o guardião dos seus dados**, e o acesso de fora só acontece pelas portas que o objeto escolhe abrir.

Duas ferramentas fazem isso:

1. `private`: fecha o campo. De fora da classe, ninguém lê nem escreve nele.
2. Getters e setters: as portas. Ficam dentro da classe e decidem o que entra e o que sai.

### `private`: fechar o campo

Você já usa `private` desde o módulo 03. Tentar mexer no campo de fora é um erro do `tsc`:

```ts
const pessoa = new Pessoa("Davi", 20, 1.75);
pessoa._nome = "Ana";   // TS2341: Property '_nome' is private and only accessible within class 'Pessoa'.
```

Guarde esta frase: **`private` é uma conferência do `tsc`**. Mais abaixo você vai ver o que isso significa na hora de executar.

### Getter e setter com `get` e `set`

Em Java, getter e setter são métodos comuns com o prefixo `get` e `set` (`getNome()`, `setNome("Ana")`). TypeScript tem um recurso da própria linguagem para isso: os **acessores** `get` e `set`. Quem usa a classe escreve `pessoa.nome`, como se fosse um atributo, mas por trás roda um método.

```ts
export class Pessoa {
    private _nome: string;
    private _idade: number;

    constructor(nome: string, idade: number) {
        this._nome = nome;
        this._idade = idade;
    }

    get nome(): string {              // roda em: pessoa.nome
        return this._nome;
    }

    set nome(novoNome: string) {      // roda em: pessoa.nome = "Ana"
        this._nome = novoNome;
    }
}
```

```ts
console.log(pessoa.nome);    // chama o getter
pessoa.nome = "Joao";        // chama o setter
```

**Convenção da trilha, valendo a partir daqui:** o campo guardado é `private` e começa com `_` (`_nome`); o getter e o setter têm o nome limpo (`nome`). Quem usa a classe só enxerga `pessoa.nome`.

O `_` existe por uma razão técnica. O campo e o acessor ocupam o mesmo "espaço de nomes" da classe, e dois membros com o mesmo nome não podem coexistir:

```ts
private nome: string;
get nome(): string { /* ... */ }   // TS2300: Duplicate identifier 'nome'.
```

> **E o `getNome()` do Java?** Escrever métodos `getNome()` e `setNome()` também funciona em TypeScript, mas não é o jeito do idioma: o código fica mais barulhento e ninguém que lê `pessoa.nome` precisa saber se por trás há um campo ou um método. Na trilha usamos `get` e `set`.

### Getter sem setter: propriedade só de leitura

Um acessor `get` sem o `set` correspondente cria uma propriedade que **só pode ser lida**:

```ts
get idade(): number {
    return this._idade;
}
// sem "set idade": ninguem de fora consegue trocar a idade
```

```ts
pessoa.idade = 5;   // TS2540: Cannot assign to 'idade' because it is a read-only property.
```

Isso é encapsulamento de verdade: você decide, atributo por atributo, o que pode ser lido, o que pode ser trocado e o que fica fechado. Se o `tsc` for ignorado, o próprio Node também recusa: a atribuição lança `TypeError: Cannot set property idade of #<Pessoa> which has only a getter` (isso vale nos arquivos da trilha, que são módulos ES; é o `"type": "module"` do `package.json`).

### Getter que calcula

O getter não precisa devolver um campo guardado. Ele pode **calcular** o valor a cada chamada:

```ts
get imc(): number {
    return this._peso / (this._altura * this._altura);
}
```

Quem usa a classe escreve `pessoa.imc`, sem saber (nem precisar saber) que não existe um campo `imc`. Você vai explorar isso no exercício 03.

### Setter sem validação: ainda não protege

Por enquanto o setter só atribui, ele ainda não recusa nada. Então `pessoa.idade = -50` continuaria valendo se existisse um `set idade`. A vantagem já existe (todo acesso passa por um ponto único), mas a proteção de verdade vem no [módulo 06](../modulo-06-validacao-e-integridade/), quando o setter vira a "alfândega" do objeto.

### `toString()`: o objeto vira texto

Sem escrever nada, um objeto vira texto de um jeito inútil:

```ts
console.log(`${pessoa}`);   // [object Object]
```

Se a classe define um método chamado `toString()`, a conversão passa a usar o que você escreveu:

```ts
toString(): string {
    return `Pessoa [nome=${this._nome}, idade=${this._idade}]`;
}
```

O JavaScript chama `toString()` sozinho quando o objeto vira texto:

| Código | Chama `toString()`? | Resultado |
| --- | --- | --- |
| `` `${pessoa}` `` | Sim | `Pessoa [nome=Davi, idade=20]` |
| `"Pessoa: " + pessoa` | Sim | `Pessoa: Pessoa [nome=Davi, idade=20]` |
| `String(pessoa)` | Sim | `Pessoa [nome=Davi, idade=20]` |
| `pessoa.toString()` | Sim, é a chamada direta | `Pessoa [nome=Davi, idade=20]` |
| `console.log(pessoa)` | **Não** | `Pessoa { _nome: 'Davi', _idade: 20 }` |

A última linha é a armadilha: o `console.log` com o objeto sozinho mostra os campos guardados (com o `_` e tudo), não o seu `toString()`. Isso não é bug, é o jeito do Node mostrar objetos para quem programa. Para ver o seu texto, converta antes: `console.log(String(pessoa))` ou `` console.log(`${pessoa}`) ``.

Uma diferença em relação ao Java: não existe `@Override`. Em TypeScript, `toString()` é um método comum que você escreve. A palavra `override` só vale quando a classe tem `extends`; sem herança, usá-la é erro (`TS4112`). O módulo 11 volta a isso.

```mermaid
classDiagram
    class Pessoa {
        -string _nome
        -number _idade
        -number _altura
        +Pessoa(nome, idade, altura)
        +nome string
        +idade number
        +altura number
        +saudacao() void
        +toString() string
    }
```

### `private` e `#campo`: o que o Node garante

Lembra do aviso do módulo 02? O `tsc` confere os tipos e **depois os tipos desaparecem**: o `node` executa o arquivo sem conferir nada. Isso vale também para `private`. Compare:

| | `private _saldo` | `#saldo` |
| --- | --- | --- |
| Quem garante | O `tsc` (só antes de executar) | O próprio JavaScript (na execução) |
| `conta._saldo = -999` | `tsc` recusa (`TS2341`) | não existe campo `_saldo` |
| `conta["_saldo"] = -999` | **`tsc` aceita**, o Node executa e o saldo muda | Não alcança o campo |
| `conta.#saldo` fora da classe | não se aplica | `tsc` recusa (`TS18013`) e o Node nem inicia: `SyntaxError` |
| Aparece em `Object.keys` e `console.log` | Sim | Não |
| Funciona com herança (`protected`) | Sim | Não existe `#` protegido |

O `#` é o "private de verdade": nada de fora da classe alcança o campo, nem ignorando o `tsc`. Veja os dois lado a lado em [exemplo/app/TesteProtecao.ts](exemplo/app/TesteProtecao.ts).

Então por que a trilha usa `private` e não `#`? Porque o `private` é bem mais prático para quem está aprendendo: aparece no diagrama de classes (`-`), dá mensagens claras do `tsc` e, principalmente, tem um irmão (`protected`) que você vai precisar no [módulo 11](../modulo-11-heranca/), quando uma classe filha precisar enxergar os campos da mãe. O `#` não tem versão `protected`. A regra prática: **dentro de um projeto de estudo, `private`; quando um valor precisa ser blindado de verdade contra qualquer código (uma chave, um saldo), `#`**.

Você usa o `#` com o mesmo `get`: o campo se chama `#saldo` e o getter pode se chamar `saldo`, sem conflito e sem `_`.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [model/Pessoa.ts](exemplo/model/Pessoa.ts): a Pessoa do módulo 04, com campos `private`, getters, setters e `toString()`.
- [app/TestePessoa.ts](exemplo/app/TestePessoa.ts): usa getters, setters e mostra as quatro formas de transformar o objeto em texto.
- [model/ContaComPrivate.ts](exemplo/model/ContaComPrivate.ts) e [model/ContaComHash.ts](exemplo/model/ContaComHash.ts): a mesma conta, protegida com `private` e com `#`.
- [app/TesteProtecao.ts](exemplo/app/TesteProtecao.ts): mostra o que cada proteção segura na execução.

Roteiro de leitura:

1. Leia `Pessoa.ts`. Quais atributos têm só getter? Quais têm getter e setter? (Dica: neste exemplo, todos têm os dois.)
2. Em `TestePessoa.ts`, preveja o que cada `console.log` imprime antes de rodar. Atenção ao penúltimo: ele chama o `toString()`?
3. Em `TesteProtecao.ts`, preveja o saldo de cada conta depois da linha `a["_saldo"] = -999`.
4. Verifique e execute, na raiz do repositório, e confira suas previsões:

   ```bash
   npx tsc --noEmit
   node modulo-05-encapsulamento/exemplo/app/TestePessoa.ts
   node modulo-05-encapsulamento/exemplo/app/TesteProtecao.ts
   ```

5. Experimente: em `TestePessoa.ts`, escreva `pessoa._nome = "Ana"` e rode `npx tsc --noEmit`. Leia a mensagem com calma: é o encapsulamento fazendo seu trabalho. Depois apague a linha.

### Experimente quebrar

Faça uma sabotagem de cada vez em uma **cópia** do exemplo, rode `npx tsc --noEmit` e leia a mensagem:

| Sabotagem | Mensagem do `tsc` |
| --- | --- |
| Escrever `pessoa._nome = "Ana"` fora da classe | `TS2341: Property '_nome' is private and only accessible within class 'Pessoa'.` |
| Apagar o `set nome` e escrever `pessoa.nome = "Ana"` | `TS2540: Cannot assign to 'nome' because it is a read-only property.` |
| Declarar `private nome: string;` junto com `get nome()` | `TS2300: Duplicate identifier 'nome'.` |
| Escrever `pessoa.nome = 42` | `TS2322: Type 'number' is not assignable to type 'string'.` |
| Escrever `pessoa.nome()` com parênteses | `TS6234: This expression is not callable because it is a 'get' accessor. Did you mean to use it without '()'?` |
| Escrever `pessoa.nomee` (letra a mais) | `TS2551: Property 'nomee' does not exist on type 'Pessoa'. Did you mean 'nome'?` |
| Escrever `override toString()` na `Pessoa` | `TS4112: This member cannot have an 'override' modifier because its containing class 'Pessoa' does not extend another class.` |
| Escrever `conta.#saldo` fora da `ContaComHash` | `TS18013: Property '#saldo' is not accessible outside class 'ContaComHash' because it has a private identifier.` |
| Escrever `constructor(private nome: string)` | `TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.` |

Um caso à parte: se você escrever `conta.#saldo` fora da classe e **executar com o `node` ignorando o `tsc`**, o resultado é `SyntaxError: Private field '#saldo' must be declared in an enclosing class`, antes de qualquer linha rodar.

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-05/exNN/`, com as pastas `model/` e `app/`.

1. [EXERCICIO-01-produto.md](exercicios/EXERCICIO-01-produto.md) (fixação): uma classe única bem simples, com getters, setters e `toString()`.
2. [EXERCICIO-02-biblioteca.md](exercicios/EXERCICIO-02-biblioteca.md) (aplicação): duas classes interagindo e um atributo que só tem getter.
3. [EXERCICIO-03-temperatura.md](exercicios/EXERCICIO-03-temperatura.md) (desafio): getters que calculam em vez de só devolver.

## Auto-avaliação

- [ ] Sei explicar por que deixar o atributo aberto é perigoso
- [ ] Escrevi `get` e `set` para os atributos de uma classe, usando o campo com `_`
- [ ] Sei criar uma propriedade só de leitura (getter sem setter) e sei qual erro aparece ao tentar escrever nela
- [ ] Sei dizer em quais situações o `toString()` é chamado sozinho e em qual não é
- [ ] Sei explicar a diferença entre `private` e `#` e o que cada um garante na execução

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| `pessoa._nome = "Ana"` fora da classe | `TS2341`: o campo é `private`. Use `pessoa.nome = "Ana"` |
| Criar o setter e esquecer o `this.` no corpo | `_nome = novoNome;` não compila (`TS2663`): falta `this._nome = novoNome;` |
| Dar ao campo e ao acessor o mesmo nome | `TS2300`: o campo ganha o `_` (`_nome`) e o acessor fica com `nome` |
| Escrever `pessoa.nome()` com parênteses | O getter se usa como atributo (`pessoa.nome`), sem parênteses (`TS6234`) |
| Imprimir com `console.log(pessoa)` e ver `Pessoa { _nome: 'Davi', ... }` | O `console.log` mostra os campos do objeto e não chama o `toString()`. Use `` `${pessoa}` `` ou `String(pessoa)` |
| Escrever `${pessoa}` e ver `[object Object]` | A classe não tem `toString()`. Esse é o comportamento padrão, não um bug |
| Achar que setter sem validação já é seguro | Ele só organiza o acesso; a proteção de verdade vem no módulo 06 |
| Achar que `private` impede qualquer acesso na execução | Só o `tsc` o confere: `conta["_saldo"]` passa. Para blindar na execução, use `#` |
| Escrever `override toString()` | `TS4112`: sem `extends`, não há o que sobrescrever. Escreva só `toString()` |

---

Anterior: [Módulo 04 — Construtores e sobrecarga](../modulo-04-construtores-e-sobrecarga/) | Próximo: [Módulo 06 — Validação e integridade](../modulo-06-validacao-e-integridade/)
