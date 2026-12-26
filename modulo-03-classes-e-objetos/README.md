# Módulo 03 — Classes e objetos

Hora de construir suas primeiras classes de verdade. Este módulo é a fundação de todos os módulos seguintes: se estes conceitos ficarem sólidos, os próximos serão muito mais fáceis.

Este módulo é propositalmente pequeno. Você vai ver só o essencial: classe, objeto, atributo, método, `new`. Getters, setters, `toString()` e mais de um jeito de criar objetos ficam para os módulos seguintes, porque cada ideia nova merece sua própria aula, sem competir por atenção com as outras.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Criar uma classe com atributos tipados e métodos
- [ ] Instanciar objetos com `new` e entender que cada um é independente
- [ ] Escrever um construtor que inicializa todos os atributos
- [ ] Escrever métodos que leem e alteram os atributos do próprio objeto, usando `this`
- [ ] Usar uma classe como tipo de variável, parâmetro e retorno

## Pré-requisitos

[Módulo 02](../modulo-02-por-que-poo/) concluído: você entende POR QUE juntamos dados e comportamento. O [módulo 01](../modulo-01-tipos/) também é necessário: a classe começa pelos tipos dos atributos.

## Conceito

### Classe = molde; objeto = coisa feita no molde

Pense em uma forma de bolo (classe) e nos bolos (objetos). A forma define o formato de todo bolo; cada bolo, porém, é um bolo que pode ter sabor diferente e ser comido sem afetar os outros.

```mermaid
classDiagram
    class Pessoa {
        -string nome
        -number idade
        -number altura
        +Pessoa(nome, idade, altura)
        +saudacao() void
        +exibirDados() void
        +fazerAniversario() void
    }
```

Este é um **diagrama de classes**, a "planta baixa" que usaremos em todos os módulos. O `-` indica privado, o `+` indica público. O porquê de `private` vem no [módulo 05](../modulo-05-encapsulamento/); por ora, saiba apenas que os atributos moram dentro do objeto e só os métodos dele mexem neles.

### A receita de uma classe (tipo primeiro, de novo)

Abra [exemplo/model/Pessoa.ts](exemplo/model/Pessoa.ts). A classe segue sempre a mesma ordem:

1. **Atributos com tipo:** o que o objeto *tem*. É o mesmo passo "descrever os dados" que você fazia com `interface` no módulo 01.
2. **Construtor:** como o objeto nasce.
3. **Métodos:** o que o objeto *faz*.

```ts
export class Pessoa {
    private nome: string;
    private idade: number;
    private altura: number;

    constructor(nome: string, idade: number, altura: number) {
        this.nome = nome;
        this.idade = idade;
        this.altura = altura;
    }

    fazerAniversario(): void {
        this.idade = this.idade + 1;
    }
}
```

Dois detalhes que você já conhece do módulo 01 se repetem aqui: parâmetros e retornos sempre com tipo (`void` quando o método não devolve nada) e `export` na frente para o arquivo poder ser importado por outro.

### O construtor

O construtor tem sempre o nome `constructor` e é chamado uma única vez por objeto, no momento do `new`. A missão dele é entregar o objeto pronto:

```ts
const maria = new Pessoa("Maria", 30, 1.65);
//            ^^^ Aqui o construtor executa
```

O `tsc` confere os argumentos: `new Pessoa("Maria", 30)` (faltou a altura) é erro `TS2554`.

> **Atalho que não usamos.** O TypeScript permite declarar atributo e construtor de uma vez só (`constructor(private nome: string)`, as *parameter properties*). Como o Node executa TypeScript apagando os tipos, e esse atalho precisa gerar código, o `tsconfig.json` da trilha o proíbe (`erasableSyntaxOnly`). Se você tentar, o `tsc` responde `TS1294`. Escrevemos por extenso, e isso também deixa mais claro o que acontece.

### O `this`

Dentro da classe, `this` significa "este objeto aqui". Em TypeScript (e JavaScript) ele é **obrigatório** para acessar qualquer atributo ou método do próprio objeto, tanto no construtor quanto nos métodos:

```ts
constructor(nome: string, idade: number, altura: number) {
    this.nome = nome;     // this.nome = atributo; nome = parâmetro
    this.idade = idade;
    this.altura = altura;
}

fazerAniversario(): void {
    this.idade = this.idade + 1;   // Sem o this, idade não existe aqui
}
```

O `this.` não é opcional. Escrever `idade = idade + 1` dentro de um método é erro: o `tsc` responde `TS2663: Cannot find name 'idade'. Did you mean the instance member 'this.idade'?`.

E o erro clássico do construtor, `nome = nome;` (sem o `this`), também é pego: o `tsc` percebe que o atributo `nome` nunca recebeu valor (`TS2564`). O **modo estrito** do `tsc` exige que todo atributo esteja inicializado quando o construtor termina.

### Métodos podem mudar o estado do objeto

Um objeto não é só uma caixa de dados: seus métodos podem alterar os próprios atributos. Repare no `fazerAniversario()` do exemplo: ele muda `idade` sem precisar de nenhum mecanismo especial, só o método fazendo o que uma pessoa faria.

### A classe também é um tipo

Ao criar a classe `Pessoa`, você ganhou de graça um **tipo** com o mesmo nome. Dá para usá-lo onde um tipo é esperado:

```ts
function apresentar(pessoa: Pessoa): void {
    pessoa.saudacao();
}
```

A diferença para a `interface Pessoa` do módulo 02:

| | `interface` | `class` |
| --- | --- | --- |
| Descreve dados e métodos | Só a forma | Forma **e** implementação |
| Existe depois que o Node executa? | Não, é apagada | Sim, cria objetos com `new` |
| Pode ter regras no construtor | Não | Sim |

Regra de bolso: `interface` descreve o que algo *é*; `class` cria algo que *existe* e sabe se comportar.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [model/Pessoa.ts](exemplo/model/Pessoa.ts): a classe com um construtor, dois métodos de leitura e um método que muda o estado do objeto.
- [app/TestePessoa.ts](exemplo/app/TestePessoa.ts): cria objetos e exercita cada método.

Roteiro de leitura sugerido:

1. Leia `Pessoa.ts` de cima para baixo.
2. Leia `TestePessoa.ts` e preveja no papel o que será impresso.
3. Verifique e execute, na raiz do repositório, e confira sua previsão:

   ```bash
   npx tsc --noEmit
   node modulo-03-classes-e-objetos/exemplo/app/TestePessoa.ts
   ```

4. Experimente: crie uma terceira `Pessoa` no `TestePessoa`, chame `fazerAniversario()` nela e prove que as outras duas não mudaram.

### Experimente quebrar

Faça uma sabotagem de cada vez em uma **cópia** do exemplo, rode `npx tsc --noEmit` e leia a mensagem:

| Sabotagem | Mensagem do `tsc` |
| --- | --- |
| Apagar `this.altura = altura;` do construtor | `TS2564: Property 'altura' has no initializer and is not definitely assigned in the constructor.` |
| Escrever `idade = idade + 1;` no método | `TS2663: Cannot find name 'idade'. Did you mean the instance member 'this.idade'?` |
| Escrever `Pessoa("Ana", 20, 1.7)` sem o `new` | `TS2348: Value of type 'typeof Pessoa' is not callable. Did you mean to include 'new'?` |
| Escrever `new Pessoa("Ana", 20)` | `TS2554: Expected 3 arguments, but got 2.` |
| Ler `maria.idade` fora da classe | `TS2341: Property 'idade' is private and only accessible within class 'Pessoa'.` |
| Declarar `let p: Pessoa;` e chamar `p.saudacao()` | `TS2454: Variable 'p' is used before being assigned.` |

Se você ignorar o `tsc` e mandar o `node` executar mesmo assim, o erro da falta do `new` aparece só na execução: `TypeError: Class constructor Pessoa cannot be invoked without 'new'`.

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-03/exNN/`, com as pastas `model/` e `app/`.

1. [EXERCICIO-01-lampada.md](exercicios/EXERCICIO-01-lampada.md) (fixação): uma classe única, com métodos que mudam o estado do objeto.
2. [EXERCICIO-02-estacionamento.md](exercicios/EXERCICIO-02-estacionamento.md) (aplicação): duas classes interagindo, um objeto guardando outros como atributos.
3. [EXERCICIO-03-semaforo.md](exercicios/EXERCICIO-03-semaforo.md) (desafio): estado interno que muda de forma cíclica, com um tipo de valores permitidos criado antes da classe.

## Auto-avaliação

- [ ] Sei explicar a diferença entre classe e objeto com um exemplo meu (não o do bolo)
- [ ] Sei por que `this.nome = nome` precisa do `this`, e por que dentro de um método também preciso dele
- [ ] Criei dois objetos da mesma classe e provei que são independentes
- [ ] Escrevi um método que muda um atributo do próprio objeto
- [ ] Sei dizer a diferença entre `interface Pessoa` e `class Pessoa`

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| `nome = nome;` no construtor | Faltou `this.`: o parâmetro recebe ele mesmo e o atributo fica sem valor. O `tsc` acusa (`TS2564`) |
| Esquecer o `this.` num método | `idade` sozinha não existe: `TS2663` |
| `Pessoa("Ana", 20, 1.7)` | Faltou o `new`: `TS2348` no `tsc` e `TypeError` na execução |
| Escrever `Pessoa(nome: string) { ... }` em vez de `constructor(...)` | Vira um método comum que nunca é chamado pelo `new`. O `tsc` percebe que os atributos ficaram sem valor (`TS2564`) |
| Declarar `let p: Pessoa;` e não fazer `new` | Variável sem objeto: `TS2454` no `tsc`. Sem o `tsc` no caminho, a execução quebra com `TypeError: Cannot read properties of undefined` |
| Imprimir o objeto com `console.log(pessoa)` | Aparece `Pessoa { nome: 'Maria', idade: 30, altura: 1.65 }`: o Node mostra os campos, não é um bug. Já `${pessoa}` num texto vira `[object Object]`. Você resolve isso no [módulo 05](../modulo-05-encapsulamento/) |

Este módulo fecha a fase Fundamentos. Antes de seguir, vale fazer a [revisão da fase](../revisoes/README.md), que mistura o que ela ensinou.

---

Anterior: [Módulo 02 — Por que POO?](../modulo-02-por-que-poo/) | Próximo: [Módulo 04 — Construtores e sobrecarga](../modulo-04-construtores-e-sobrecarga/)
