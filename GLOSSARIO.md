# Glossário de POO

Termos usados nos módulos, explicados em linguagem simples e com um exemplo mínimo. Use este arquivo como consulta rápida sempre que um nome aparecer e você não lembrar o que significa.

> Os exemplos de código abaixo seguem as convenções da trilha em TypeScript. Os termos de módulos ainda em conversão (Java) estão descritos pelo conceito, e a sintaxe exata será fixada quando o módulo for convertido.

## Tipo

Uma regra que diz que valores um dado aceita. `string`, `number` e `boolean` são tipos básicos; `interface`, `type` e `class` criam tipos seus. O `tsc` confere os tipos **antes** de o programa rodar, e eles desaparecem na execução. Visto no módulo 01.

```ts
const idade: number = 20;
```

## Inferência de tipo

O TypeScript descobre o tipo sozinho quando o valor deixa isso óbvio: `const idade = 20` já é um `number`. A trilha anota sempre os parâmetros e os retornos das funções, e as variáveis só quando a inferência não basta.

## interface

Descreve a **forma** de um objeto: quais campos ele tem e de que tipo. Não cria objeto e some na execução. Também pode descrever contratos de comportamento (módulo 14).

```ts
export interface Aluno {
    readonly nome: string;
    notas: number[];
    observacao?: string;   // campo opcional
}
```

## União literal

Um tipo que aceita só alguns valores exatos. Evita `string` solta onde só valores específicos fazem sentido.

```ts
export type Situacao = "aprovado" | "recuperacao" | "reprovado";
```

## Classe

O molde, a planta, a receita. Define quais dados e comportamentos os objetos daquele tipo terão. Uma classe `Pessoa` define que toda pessoa tem `nome` e `idade`, mas a classe sozinha não é nenhuma pessoa específica. Ao criar a classe, você ganha também um tipo com o mesmo nome.

```ts
export class Pessoa {
    private nome: string;
    private idade: number;
    // ...
}
```

## Objeto (ou instância)

Um exemplar concreto criado a partir da classe, com valores próprios. Duas instâncias de `Pessoa` são independentes: mudar o nome de uma não afeta a outra.

```ts
const ana = new Pessoa("Ana", 30);
const bia = new Pessoa("Bia", 25);
```

## Atributo

Uma variável que pertence ao objeto e guarda seu estado. `nome` e `idade` são atributos de `Pessoa`. Em TypeScript, cada atributo é declarado com seu tipo no topo da classe.

## Método

Uma ação que o objeto sabe realizar, geralmente usando seus próprios atributos. `calcularImc()` é um método de `Pessoa`.

## Construtor

O método especial chamado na hora do `new`, responsável por inicializar o objeto. Em TypeScript tem sempre o nome `constructor` e não declara tipo de retorno. O modo estrito exige que todo atributo tenha valor quando o construtor termina.

```ts
constructor(nome: string, idade: number) {
    this.nome = nome;
    this.idade = idade;
}
```

## this

Referência ao "próprio objeto". Em TypeScript é **obrigatório** para acessar qualquer atributo ou método do próprio objeto (`this.nome`, `this.idade`), tanto no construtor quanto nos métodos.

## Encapsulamento

Proteger os dados do objeto (`private`) e controlar o acesso por métodos. Impede que qualquer parte do programa coloque um valor inválido direto no atributo. Visto nos módulos 05 e 06.

## private e #campo

Duas formas de esconder um atributo. `private` é uma conferência do `tsc`: some na execução, e `objeto["_campo"]` ainda passa. `#campo` é do próprio JavaScript e vale na execução: de fora da classe o campo não existe, e escrever `objeto.#campo` é `SyntaxError`. A trilha usa `private` (tem `protected` para a herança) e reserva o `#` para o que precisa ser blindado de verdade. Visto no módulo 05.

```ts
private _saldo: number;   // regra do tsc
#saldo: number;           // regra do JavaScript, vale na execucao
```

## Getter e Setter

Acessores escritos com `get` e `set`: de fora da classe parecem um atributo (`pessoa.nome`, `pessoa.nome = "Ana"`), mas executam um método. O campo guardado fica `private` com um `_` na frente (`_nome`). Um `get` sem `set` cria uma propriedade só de leitura (escrever nela é `TS2540`), e um `get` pode calcular o valor em vez de devolver um campo guardado. O setter é o lugar ideal para validar. Um `set` não pode devolver valor. Visto nos módulos 05 e 06.

```ts
get nome(): string { return this._nome; }
set nome(novoNome: string) { this._nome = novoNome; }
```

## Validação

Conferir o **sentido** de um valor antes de aceitá-lo, dentro do setter e do construtor. O tipo (`number`) só confere a forma: `-50` e `NaN` são `number`, e só a regra os barra. Visto no módulo 06.

## Herança

Uma classe (`Carro`) reaproveita e estende outra (`Veiculo`) usando `extends`. A filha ganha os atributos e métodos da mãe e pode adicionar os seus. Visto no módulo 11.

```ts
class Carro extends Veiculo { /* ... */ }
```

## super

Dentro da classe filha, referencia a classe mãe. `super(...)` chama o construtor da mãe (e vem antes de qualquer uso de `this`); `super.metodo()` chama a versão original de um método sobrescrito.

## Sobrescrita (Override)

A classe filha fornece uma nova implementação para um método herdado, mantendo a mesma assinatura. Em TypeScript marcamos com a palavra `override`, e o `tsc` confere que o método realmente existe na mãe. Visto nos módulos 11 e 12.

## Sobrecarga (Overload)

Vários jeitos de chamar a mesma função ou método com parâmetros diferentes. Em TypeScript não existem dois corpos com o mesmo nome na classe: escrevem-se **assinaturas de sobrecarga** (sem corpo) seguidas de **uma única implementação**. Só o `tsc` confere as assinaturas; na execução existe uma implementação só. Não confundir com sobrescrita. Visto no módulo 04, revisado no módulo 12.

## Parâmetro com valor padrão

Parâmetro que ganha um valor quando quem chama o omite: `altura: number = 1.70`. É a forma mais simples de oferecer mais de um jeito de criar um objeto ou chamar um método. Visto no módulo 04.

## Método estático de fábrica

Método `static` que monta e devolve um objeto da própria classe, com nome que explica o que está sendo criado (`Pessoa.anonima()`, `Desconto.fixo(15)`). Pertence à classe, não a um objeto. Costuma ser combinado com um `private constructor`. Visto no módulo 04, o `static` é aprofundado no módulo 07.

## Classe abstrata

Classe que não pode ser instanciada com `new`; existe para ser mãe de outras. Pode ter métodos abstratos (sem corpo) que as filhas são obrigadas a implementar. Marcada com a palavra `abstract`. Vista no módulo 13.

## Abstração

O pilar de "modelar só o que importa". Ao criar a classe `Aluno` para a academia, guardamos nome, idade e plano, e ignoramos cor dos olhos, time de futebol etc. Abstrair é decidir o que entra e o que fica de fora do modelo.

## Polimorfismo

"Muitas formas": tratar objetos de classes diferentes pelo tipo comum (mãe ou interface) e deixar cada um responder do seu jeito. Num `for...of` sobre uma lista de `Funcionario`, cada `calcularSalario()` executa a versão da classe real do objeto. Visto nos módulos 12 e 14.

## Interface como contrato

Além de descrever a forma de dados, uma `interface` pode servir de contrato: só declara métodos (o quê), sem implementação (o como). Quem usa `implements` é obrigado a implementar tudo. Uma classe pode implementar várias interfaces. O TypeScript confere pela **estrutura**: o que importa é ter os membros certos, e a interface desaparece na execução. Vista no módulo 14.

## Exceção

Um objeto que representa um erro em tempo de execução. É lançado com `throw` e tratado com `try/catch`. Em TypeScript não existem exceções verificadas (checked): nada obriga o `tsc` a exigir tratamento, e o valor capturado no `catch` chega como `unknown`, então é preciso conferir (`instanceof`) antes de usar. Erros personalizados são classes que estendem `Error`. Vistas no módulo 15.

## Refatoração

Melhorar a estrutura interna do código **sem mudar seu comportamento**: extrair funções, extrair classes, renomear, eliminar duplicação. Vista no módulo 16.

## Módulo (arquivo)

Em TypeScript, cada arquivo é um módulo: o que está nele só aparece para os outros se for exportado com `export` e trazido com `import`. Nos módulos da trilha organizamos os arquivos em pastas: `types` (tipos), `model` (classes de domínio), `util` (funções auxiliares), `exception` (erros personalizados) e `app` (programas executáveis).

## import type

Forma de importar algo que só existe para o `tsc` (`interface` e `type`). Como os tipos desaparecem na execução, o `import` precisa avisar com a palavra `type`. O caminho termina sempre em `.ts`. Visto no módulo 01.

```ts
import type { Aluno } from "../types/Aluno.ts";
```

## Lista (array)

Sequência de valores do mesmo tipo que cresce conforme necessário: `Aluno[]`. Percorrida com `for...of`. Vista nos módulos 01 e 08.

## Entrada de dados (readline)

Leitura do que o usuário digita no terminal, feita com o módulo `node:readline/promises` e `async/await`. Vista no módulo 09.

## static

Marca atributos e métodos que pertencem à **classe**, não a cada objeto. Uma chamada como `Validacoes.validarIdade(20)` não precisa criar objeto. Aparece primeiro no módulo 04, nos métodos estáticos de fábrica, e é aprofundado no módulo 07. Cuidado: programa só com `static` é programa procedural disfarçado (o módulo 02 explica).

## toString()

Método comum que devolve a representação em texto do objeto. É chamado sozinho quando o objeto vira texto: `` `${objeto}` ``, `"texto" + objeto` e `String(objeto)`. Sem ele, o resultado é `[object Object]`. Já `console.log(objeto)` **não** o chama: o Node mostra os campos guardados do objeto. Não leva `override`, porque a classe não herda de nenhuma outra. Visto no módulo 05.

## Igualdade (`===`)

O operador `===` compara **referências** quando os dois lados são objetos: dois objetos com o mesmo conteúdo, criados separadamente, não são `===`. Para comparar por conteúdo, escrevemos nosso próprio método (como `equals`). Coleções como `Map` e `Set` também usam a referência. Visto no módulo 10.

## `tsc` e `node`

O `tsc` (compilador do TypeScript) **verifica** os tipos com `npx tsc --noEmit`, sem executar nada. O `node` **executa** o arquivo `.ts`, apagando os tipos sem conferi-los. Por isso a regra da trilha é: verificar antes de executar. Visto no módulo 00.

## Modo estrito (`strict`)

Configuração do `tsc` que liga as verificações mais rígidas: atributo sem valor inicial, variável usada antes de receber valor, `null`/`undefined` onde não deveria. Está ligado em todos os módulos.
