# Módulo 04 — Construtores e sobrecarga

No módulo 03 a `Pessoa` tinha um único jeito de ser criada, exigindo nome, idade e altura sempre. Neste módulo você vai dar a uma classe mais de um jeito de criar objetos. Quem vem de Java espera escrever vários construtores com o mesmo nome; em TypeScript isso **não existe**, e o módulo mostra o que existe no lugar: parâmetros com valor padrão, assinaturas de sobrecarga e métodos estáticos de fábrica.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Explicar por que uma classe em TypeScript tem um único `constructor`
- [ ] Usar parâmetros opcionais e com valor padrão para oferecer mais de um jeito de criar o objeto
- [ ] Escrever assinaturas de sobrecarga com uma única implementação
- [ ] Criar objetos por meio de um método estático de fábrica
- [ ] Escolher entre as três técnicas, justificando a escolha
- [ ] Reconhecer os erros do `tsc` ligados a construtores e sobrecarga

## Pré-requisitos

[Módulo 03](../modulo-03-classes-e-objetos/) concluído: você já sabe escrever uma classe com um construtor, atributos e métodos. Do [módulo 01](../modulo-01-tipos/) você vai reaproveitar o parâmetro opcional (`?`), o valor `undefined` e o operador `??`.

## Conceito

### O problema: um construtor só não basta

No módulo 03, `Pessoa` exigia nome, idade e altura sempre. Mas nem toda pessoa que você vai criar tem a altura à mão. Forçar quem usa a classe a inventar um valor é ruim; não ter opção nenhuma também é ruim.

Em Java a solução seria escrever vários construtores. Em TypeScript, tentar isso dá erro:

```ts
export class Pessoa {
    constructor(nome: string, idade: number) { /* ... */ }
    constructor(nome: string) { /* ... */ }   // TS2392: Multiple constructor implementations are not allowed.
}
```

Uma classe tem **um único** `constructor` com corpo. Mesmo assim, dá para oferecer vários jeitos de criar o objeto, com três ferramentas.

### Ferramenta 1: parâmetro com valor padrão

Quando só faltam dados que têm um valor sensato, o parâmetro ganha um `=` com o valor padrão. Quem chama pode omiti-lo:

```ts
constructor(nome: string, idade: number, altura: number = 1.70) {
    this.nome = nome;
    this.idade = idade;
    this.altura = altura;
}
```

```ts
new Pessoa("Davi", 20);          // altura vale 1.70
new Pessoa("Ana", 30, 1.65);     // altura vale 1.65
```

O `tsc` conta os argumentos olhando só os obrigatórios: com a classe acima, `new Pessoa("Ana")` é erro `TS2554: Expected 2-3 arguments, but got 1.`

Variações que você vai encontrar:

| Forma | Significado |
| --- | --- |
| `altura: number = 1.70` | Se não vier (ou vier `undefined`), vale `1.70` |
| `altura?: number` | Opcional, **sem** padrão: dentro do corpo o tipo é `number \| undefined`, e você trata com `altura ?? 1.70` |
| `altura: number = largura` | O padrão pode usar um parâmetro anterior |

Regra de ordem: um parâmetro obrigatório não pode vir depois de um opcional (`TS1016: A required parameter cannot follow an optional parameter.`). Os opcionais ficam sempre no fim.

### Ferramenta 2: assinaturas de sobrecarga (overload signatures)

Às vezes o **significado** dos argumentos muda conforme a forma da chamada. Em `new Duracao(90)` o número são minutos; em `new Duracao(1, 30)` o primeiro são horas. Um valor padrão não resolve isso. Aqui entram as **assinaturas de sobrecarga**: você escreve cada forma permitida, sem corpo, e depois **uma única implementação** que aceita todas.

```ts
export class Duracao {
    private totalDeMinutos: number;

    // 1. As assinaturas: o que quem usa a classe enxerga (sem corpo, terminam em ;)
    constructor(minutos: number);
    constructor(horas: number, minutos: number);

    // 2. A implementação: uma só, com corpo, aceitando todas as formas
    constructor(horasOuMinutos: number, minutos?: number) {
        if (minutos === undefined) {
            this.totalDeMinutos = horasOuMinutos;
        } else {
            this.totalDeMinutos = horasOuMinutos * 60 + minutos;
        }
    }
}
```

Três coisas importantes:

1. **Quem chama só enxerga as assinaturas.** A assinatura da implementação (`horasOuMinutos: number, minutos?: number`) fica escondida. Mesmo que você desse à implementação um terceiro parâmetro opcional, `new Duracao(1, 2, 3)` continuaria sendo erro (`TS2554`), porque nenhuma assinatura de cima aceita três argumentos.
2. **A implementação precisa ser compatível com as assinaturas.** Se um tipo não bater (por exemplo, `string` na implementação e `number` na assinatura), o `tsc` acusa `TS2394`.
3. **Tudo isso é só tipo.** Ao executar, o Node apaga as assinaturas e sobra um único `constructor`. Nenhum "casamento de assinatura" acontece em tempo de execução: é o `tsc` quem confere, antes.

```mermaid
flowchart LR
    A["new Duracao(1, 30)"] --> B{"tsc compara com<br>cada assinatura"}
    B -->|"nao bate"| C["(minutos)"]
    B -->|"bate"| D["(horas, minutos)"]
    D --> E["Implementacao unica<br>(roda no node)"]
    C -.-> E
```

Compare com o Java: lá existiam três corpos de construtor e o compilador escolhia um. Aqui existe **um** corpo e o `tsc` só confere se a chamada é permitida.

### Ferramenta 3: método estático de fábrica

Uma terceira saída é criar um **método estático** que monta e devolve o objeto. Método `static` pertence à **classe**, não a um objeto: chama-se `Pessoa.anonima()`, sem precisar ter uma pessoa antes (o [módulo 07](../modulo-07-static-e-classes-utilitarias/) aprofunda o `static`).

```ts
export class Pessoa {
    // ...
    static anonima(): Pessoa {
        return new Pessoa("Carlos", 20, 1.75);
    }
}

const padrao = Pessoa.anonima();
```

A grande vantagem é o **nome**. Compare:

```ts
Desconto.percentual(10)     // dá para ler o que é
Desconto.fixo(15)           // dá para ler o que é
new Desconto(10)            // 10 o quê? Percentual? Reais?
```

Quando o construtor deve ser usado **só pelas fábricas**, ele pode ser `private`: quem tentar `new Desconto(...)` de fora leva `TS2673: Constructor of class 'Desconto' is private and only accessible within the class declaration.` Você vai usar isso no exercício 03.

Um erro frequente: chamar a fábrica por meio de um objeto. `pessoa.anonima()` não funciona, pois o método é da classe: `TS2576: Property 'anonima' does not exist on type 'Pessoa'. Did you mean to access the static member 'Pessoa.anonima' instead?`

### E o `this(...)` do Java?

Em Java um construtor podia chamar outro (`this(nome, idade, 1.70)`) para não repetir código. Em TypeScript **não existe** `this(...)`, e quase nunca faz falta:

- Com valor padrão ou sobrecarga, a lógica fica num único corpo, escrita uma vez só.
- Com fábricas, cada fábrica termina em `new Classe(...)`, reaproveitando o construtor.

Se você escrever `this(nome, 0)` num construtor, o `tsc` responde `TS2349: This expression is not callable.`

### Qual ferramenta usar?

| Situação | Ferramenta |
| --- | --- |
| Faltam dados que têm um valor padrão sensato (altura 1.70, tamanho "media") | **Parâmetro com valor padrão** |
| O significado dos argumentos muda conforme a forma da chamada (`(90)` x `(1, 30)`) | **Assinaturas de sobrecarga** |
| Os argumentos têm o mesmo tipo mas significados diferentes (percentual x fixo), ou um nome ajuda a leitura | **Método estático de fábrica** |

Comece sempre pela mais simples: se um valor padrão resolve, não escreva sobrecarga.

### Por que isso não é a mesma coisa que sobrescrita

Você vai ouvir os dois termos o curso inteiro; eles não têm nada a ver um com o outro:

| | Sobrecarga (overload) |
| --- | --- |
| Onde | Várias **assinaturas** do mesmo método ou construtor, **na mesma classe** |
| Nome | O mesmo |
| Parâmetros | Diferentes (quantidade e/ou tipos) |
| Quem confere | O `tsc`, em tempo de verificação. Na execução só existe uma implementação |

**Sobrescrita** (override) só faz sentido quando uma classe herda de outra e reescreve um método da classe mãe. Como herança ainda não foi vista, a comparação lado a lado fica para o [módulo 12](../modulo-12-sobrescrita-e-polimorfismo/).

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [model/Pessoa.ts](exemplo/model/Pessoa.ts): valor padrão no parâmetro e método estático de fábrica.
- [app/TestePessoa.ts](exemplo/app/TestePessoa.ts): cria pessoas com e sem altura e pela fábrica.
- [model/Duracao.ts](exemplo/model/Duracao.ts): assinaturas de sobrecarga com uma implementação.
- [app/TesteDuracao.ts](exemplo/app/TesteDuracao.ts): cria durações nas duas formas.

Roteiro de leitura:

1. Leia `Pessoa.ts` e responda no papel: quantos jeitos de criar uma `Pessoa` existem? Quais são?
2. Em `TestePessoa.ts`, preveja a altura impressa para cada pessoa antes de rodar.
3. Leia `Duracao.ts` e diga qual é a diferença entre as duas primeiras linhas `constructor(...)` e a terceira.
4. Verifique e execute, na raiz do repositório, e confira suas previsões:

   ```bash
   npx tsc --noEmit
   node modulo-04-construtores-e-sobrecarga/exemplo/app/TestePessoa.ts
   node modulo-04-construtores-e-sobrecarga/exemplo/app/TesteDuracao.ts
   ```

5. Experimente: adicione uma terceira assinatura `constructor(horas: number, minutos: number, segundos: number);` em `Duracao` e crie `new Duracao(1, 2, 3)`. O `tsc` aceita? Os segundos entram na conta? O que falta na implementação?

### Experimente quebrar

Faça uma sabotagem de cada vez em uma **cópia** do exemplo, rode `npx tsc --noEmit` e leia a mensagem:

| Sabotagem | Mensagem do `tsc` |
| --- | --- |
| Escrever um segundo `constructor` com corpo na `Pessoa` | `TS2392: Multiple constructor implementations are not allowed.` |
| Escrever `new Pessoa("Ana")` | `TS2554: Expected 2-3 arguments, but got 1.` |
| Declarar `altura?: number` antes de um parâmetro obrigatório | `TS1016: A required parameter cannot follow an optional parameter.` |
| Escrever `new Duracao(1, 2, 3)` | `TS2554: Expected 1-2 arguments, but got 3.` |
| Escrever `new Duracao()` | `TS2554: Expected 1-2 arguments, but got 0.` |
| Escrever `new Duracao("90")` | `TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.` |
| Trocar `horasOuMinutos: number` por `horasOuMinutos: string` na implementação | `TS2394: This overload signature is not compatible with its implementation signature.` |
| Apagar a implementação, deixando só as assinaturas | `TS2390: Constructor implementation is missing.` |
| Escrever `padrao.anonima()` em vez de `Pessoa.anonima()` | `TS2576: Property 'anonima' does not exist on type 'Pessoa'. Did you mean to access the static member 'Pessoa.anonima' instead?` |
| Escrever `this(nome, 0)` dentro de um construtor | `TS2349: This expression is not callable.` |

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-04/exNN/`, com as pastas `types/`, `model/` e `app/` quando o exercício pedir.

1. [EXERCICIO-01-formas-geometricas.md](exercicios/EXERCICIO-01-formas-geometricas.md) (fixação): assinaturas de sobrecarga com uma implementação.
2. [EXERCICIO-02-pedido-de-pizza.md](exercicios/EXERCICIO-02-pedido-de-pizza.md) (aplicação): valores padrão no construtor, um tipo criado antes da classe e um objeto recebendo outros como parâmetro.
3. [EXERCICIO-03-desconto.md](exercicios/EXERCICIO-03-desconto.md) (desafio): quando a sobrecarga não resolve, métodos estáticos de fábrica e construtor `private`.

## Auto-avaliação

- [ ] Sei explicar por que `class` em TypeScript não aceita dois construtores com corpo
- [ ] Sei escrever um parâmetro com valor padrão e prever o que acontece quando ele é omitido
- [ ] Sei escrever assinaturas de sobrecarga e a implementação que as atende
- [ ] Sei dizer por que a assinatura da implementação não é visível para quem chama
- [ ] Sei escrever e chamar um método estático de fábrica
- [ ] Sei escolher entre valor padrão, sobrecarga e fábrica para um caso novo
- [ ] Sei dizer a diferença entre sobrecarga e sobrescrita, mesmo sem ainda ter visto a segunda em código

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| Escrever dois `constructor` com corpo, como no Java | `TS2392`: só existe uma implementação. Use valor padrão, sobrecarga ou fábrica |
| Esquecer a implementação depois das assinaturas | `TS2390`: as assinaturas sozinhas não têm código para executar |
| Implementação com tipo incompatível com alguma assinatura | `TS2394`: a implementação precisa ser compatível com as assinaturas |
| Adicionar uma assinatura com parâmetro a mais e esquecer a implementação | O `tsc` aceita, mas a implementação não tem onde receber o valor extra: ele é ignorado. Confira se a implementação trata todas as formas |
| Achar que a assinatura da implementação também pode ser chamada | Quem chama só enxerga as assinaturas de sobrecarga |
| Escrever duas assinaturas com o mesmo tipo de parâmetro e nomes diferentes (`(percentual: number)` e `(valorFixo: number)`) | O `tsc` **não reclama**, mas a sobrecarga não ajuda: para o `tsc` as duas são `(number)`. Use fábricas com nomes diferentes |
| Chamar a fábrica pelo objeto (`pessoa.anonima()`) | O método é da classe: `Pessoa.anonima()` (`TS2576`) |
| Usar sobrecarga onde um valor padrão bastava | Funciona, mas é código a mais. Prefira a ferramenta mais simples |
| Confundir sobrecarga com sobrescrita | Sobrecarga é a mesma classe com formas diferentes de chamada; sobrescrita precisa de herança (módulo 12) |

---

Anterior: [Módulo 03 — Classes e objetos](../modulo-03-classes-e-objetos/) | Próximo: [Módulo 05 — Encapsulamento](../modulo-05-encapsulamento/)
