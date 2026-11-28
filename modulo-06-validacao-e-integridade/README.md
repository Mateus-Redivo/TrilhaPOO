# Módulo 06 — Validação e integridade

No módulo anterior seus objetos já protegiam os campos com `private` e ofereciam `get` e `set`. Mas os setters só organizavam o acesso, sem recusar nada. Agora eles aprendem a **se proteger de verdade**: ninguém mais vai conseguir colocar uma idade de -50 anos numa `Pessoa`. Em TypeScript isso vem com uma lição extra: o tipo `number` aceita muito mais valores do que você imagina, e só a sua regra consegue barrá-los.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Escrever setters que validam antes de aceitar um valor
- [ ] Explicar o que o tipo garante e o que só a validação garante
- [ ] Fazer o construtor validar também, delegando para os setters
- [ ] Explicar por que um objeto nunca deve nascer num estado inválido
- [ ] Reconhecer os erros do `tsc` ligados a setters e a campos sem valor inicial

## Pré-requisitos

[Módulo 05](../modulo-05-encapsulamento/) concluído: campos `private` com `_`, `get` e `set`, `toString()`.

## Conceito

### A receita da validação

1. Campos `private`, getters e setters: isso já está pronto desde o módulo 05.
2. O setter passa a **recusar** valores fora da regra, em vez de só atribuir:

```ts
set idade(novaIdade: number) {
    if (!Number.isInteger(novaIdade) || novaIdade < 0 || novaIdade > 150) {
        console.log(`Erro: idade invalida: ${novaIdade}`);
        return;                 // recusa o valor, o atributo nao muda
    }
    this._idade = novaIdade;
}
```

```mermaid
flowchart LR
    A["Codigo externo"] -->|"pessoa.idade = -50"| B{"Validacao<br>no setter"}
    B -->|"valor valido"| C["Campo atualizado"]
    B -->|"valor invalido"| D["Valor recusado<br>objeto continua integro"]
```

Regra de ouro: **não existe caminho para o campo que passe por fora da validação**. É isso que garante que o objeto nunca fica num estado inválido.

### O que o tipo garante e o que ele não garante

Você pode pensar: "o `tsc` já confere os tipos, para que validar?". Compare:

| Quem confere | O que confere | Exemplo |
| --- | --- | --- |
| O `tsc` (tipo) | A **forma** do valor | `pessoa.idade = "30"` é recusado: `TS2322: Type 'string' is not assignable to type 'number'.` |
| O setter (regra) | O **sentido** do valor | `pessoa.idade = -50` passa no `tsc`, porque -50 é um `number` |

O tipo `number` é bem mais largo do que "idade". Ele aceita negativos, decimais, `Infinity` e até `NaN` ("não é um número", que curiosamente é do tipo `number`). Por isso a regra `novaIdade < 0 || novaIdade > 150` **sozinha tem um furo**: toda comparação com `NaN` dá `false`, então `NaN` atravessaria a conferência. A solução é começar pela pergunta certa:

| Pergunta | Ferramenta |
| --- | --- |
| É um número inteiro (barra `NaN`, `Infinity` e `30.5`)? | `Number.isInteger(x)` |
| É um número finito, decimal permitido (barra `NaN` e `Infinity`)? | `Number.isFinite(x)` |
| A string está vazia, ignorando espaços? | `texto.trim() === ""` |
| A string tem algum dígito? | `/\d/.test(texto)` |

Resumindo: o tipo faz a primeira peneira, e a validação faz a segunda. Você precisa das duas.

### O construtor também precisa validar

Se só o setter validasse, o construtor ainda poderia criar um objeto com dados inválidos direto, e a validação viraria decoração. A solução: o construtor **não escreve nos campos**, ele passa pelos próprios setters:

```ts
export class Pessoa {
    private _nome: string = "Sem nome";    // valores seguros de partida
    private _idade: number = 0;
    private _altura: number = 1.70;

    constructor(nome: string, idade: number, altura: number) {
        this.nome = nome;        // chama "set nome": se for recusado, vale o valor seguro
        this.idade = idade;      // chama "set idade"
        this.altura = altura;    // chama "set altura"
    }
}
```

Duas coisas para notar:

1. Dentro do construtor, `this.idade = idade` (sem o `_`) chama o **setter**, enquanto `this._idade = idade` escreveria direto no campo, furando a regra. Este é o erro mais traiçoeiro do módulo, porque os dois compilam.
2. Os valores seguros ficam **no próprio campo** (`= 0`). Isso é exigência do modo estrito: se o construtor só atribui por meio de setters, o `tsc` não consegue provar que o campo ganhou valor e acusa `TS2564: Property '_idade' has no initializer and is not definitely assigned in the constructor.` Com o valor inicial, o erro some, e o objeto tem onde "cair" quando um argumento é recusado.

Assim a regra existe **num lugar só** (dentro de cada setter) e vale tanto para quem cria o objeto quanto para quem o modifica depois.

### Um setter não devolve nada

Em Java era comum um setter devolver `true` ou `false` para avisar se aceitou. Em TypeScript um `set` **não pode** devolver valor: nem declarar tipo de retorno (`TS1095`) nem usar `return false` (`TS2408: Setters cannot return a value.`). Nesta altura da trilha, então, o setter faz duas coisas ao recusar: **avisa** com uma mensagem e **não altera** o campo (o `return` sem valor).

Isso tem um custo: quem chamou não fica sabendo, em código, que o valor foi recusado. A solução melhor é lançar uma exceção, que interrompe quem chamou e não pode ser ignorada. Você aprende isso no [módulo 15](../modulo-15-excecoes/). Até lá, "avisar e recusar" é suficiente para entender a ideia da integridade.

### Validação e `private`: lembre do módulo 05

Todo esse esforço só vale se **não houver outra porta**. No módulo 05 você viu que o `private` é uma conferência do `tsc` e que `pessoa["_idade"] = -50` passa por ele. Num projeto de estudo isso é aceitável, pois ninguém está tentando enganar o `tsc`. Se um valor precisar ser blindado de verdade, o campo vira `#idade`, e a validação do setter passa a ser o único caminho até ele.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [model/Pessoa.ts](exemplo/model/Pessoa.ts): a Pessoa do módulo 05, agora com setters que validam e um construtor que passa por eles.
- [app/TesteValidacoes.ts](exemplo/app/TesteValidacoes.ts): ataca o objeto diretamente, tentando quebrá-lo de várias formas.

```bash
npx tsc --noEmit
node modulo-06-validacao-e-integridade/exemplo/app/TesteValidacoes.ts
```

Roteiro de leitura:

1. Em `Pessoa.ts`, ache a linha que protege contra `NaN`. O que aconteceria se ela fosse apagada e a conferência ficasse só `novaIdade < 0 || novaIdade > 150`?
2. Em `TesteValidacoes.ts`, preveja a saída de cada bloco antes de rodar. No bloco 4, que nome, idade e altura a `suspeito` terá?
3. Execute e confira. Toda vez que um valor inválido é recusado, o objeto continua com o último valor válido. Nada quebra silenciosamente.
4. Experimente: no construtor, troque `this.idade = idade` por `this._idade = idade` e rode de novo. O que mudou no bloco 4? O `tsc` reclamou? (Spoiler: não. Quem reclama é a saída do programa.)

### Experimente quebrar

Faça uma sabotagem de cada vez em uma **cópia** do exemplo e leia o resultado:

| Sabotagem | O que acontece |
| --- | --- |
| Apagar o `= 0` de `_idade` | `TS2564: Property '_idade' has no initializer and is not definitely assigned in the constructor.` |
| Escrever `pessoa.idade = "30"` | `TS2322: Type 'string' is not assignable to type 'number'.` |
| Escrever `set idade(n: number): boolean` | `TS1095: A 'set' accessor cannot have a return type annotation.` |
| Escrever `return false;` dentro de um setter | `TS2408: Setters cannot return a value.` |
| Apagar o `Number.isInteger` e rodar `ana.idade = NaN` | Nenhum erro do `tsc`: o `NaN` entra no objeto e a idade vira `NaN` |
| Esquecer o `return;` depois da mensagem de erro | Nenhum erro do `tsc`: a mensagem aparece, mas o valor inválido entra mesmo assim |
| Trocar `this.idade = idade` por `this._idade = idade` no construtor | Nenhum erro do `tsc`: o objeto nasce com a idade inválida |

As três últimas linhas são as mais perigosas: o `tsc` não tem como saber que a sua regra foi desrespeitada. Só o teste de ataque descobre.

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-06/exNN/`, com as pastas `model/` e `app/`.

1. [EXERCICIO-01-conta-de-jogador.md](exercicios/EXERCICIO-01-conta-de-jogador.md) (fixação): construa uma classe blindada por validações.
2. [EXERCICIO-02-loja.md](exercicios/EXERCICIO-02-loja.md) (aplicação): validação em duas classes, uma regra de negócio que depende da outra.
3. [EXERCICIO-03-tanque-de-combustivel.md](exercicios/EXERCICIO-03-tanque-de-combustivel.md) (desafio): um invariante mantido por dois métodos diferentes.

## Auto-avaliação

- [ ] Meus setters recusam valores inválidos (testei com valores absurdos, inclusive `NaN` e decimais)
- [ ] Sei dizer o que o tipo `number` garante e o que ele deixa passar
- [ ] Entendi por que o construtor também deve validar (passando pelos setters)
- [ ] Sei explicar por que a regra de validação deve existir num lugar só
- [ ] Sei explicar por que um setter não pode devolver `true` ou `false` em TypeScript

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| Validar no setter mas não no construtor | O objeto nasce inválido; a validação vira decoração |
| Setter que avisa do erro mas atribui mesmo assim | Faltou o `return;` depois da mensagem |
| Construtor atribuindo direto (`this._idade = idade;`) em vez de `this.idade = idade;` | Reintroduz o mesmo buraco que o setter tentou fechar. Os dois compilam, só o teste de ataque percebe |
| Validar só com `x < 0 \|\| x > 150` | `NaN` passa, porque toda comparação com ele é falsa. Comece por `Number.isInteger(x)` ou `Number.isFinite(x)` |
| Esquecer o valor seguro no campo | `TS2564`: o `tsc` não vê a atribuição feita por meio do setter |
| Tentar fazer o setter devolver `false` | `TS2408`: um `set` não devolve valor. Avise com uma mensagem (e, no módulo 15, lance uma exceção) |
| Achar que o tipo `number` já valida a idade | O tipo só confere a forma. `-50` e `NaN` são `number` |

---

Anterior: [Módulo 05 — Encapsulamento](../modulo-05-encapsulamento/) | Próximo: [Módulo 07 — static e classes utilitárias](../modulo-07-static-e-classes-utilitarias/)
