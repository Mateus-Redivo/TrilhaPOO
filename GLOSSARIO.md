# Glossário de POO

Termos que aparecem nos módulos, explicados em linguagem simples. Sempre que um README usar uma palavra que você não reconhece, procure aqui antes de seguir.

Os termos estão em ordem alfabética, e a marca no fim de cada verbete diz em qual módulo o termo é apresentado.

> Os termos de módulos ainda em construção estão descritos pelo conceito, e a sintaxe exata será fixada quando o módulo ficar pronto.

## A

**Abstração**: o pilar de "modelar só o que importa" para o problema. Na classe `Aluno` de uma academia, guardamos nome, idade e plano, e ignoramos a cor dos olhos. *(Módulo 02)*

**`as const`**: pede ao `tsc` que trate os valores de um objeto como fixos, cada um com seu próprio tipo literal. Usado para representar um conjunto fechado de valores. *(Módulo 07)*

**`async` e `await`**: `await` espera o valor de uma Promise. Só vale dentro de uma função `async` ou direto no arquivo. *(Módulo 09)*

**Atributo**: uma variável que pertence ao objeto e guarda o estado dele, declarada com seu tipo no topo da classe. `nome` e `idade` são atributos de `Pessoa`. *(Módulo 03)*

## C

**Classe**: o molde que define quais dados e comportamentos os objetos daquele tipo terão. Ao criar a classe `Pessoa`, você ganha também um tipo com o mesmo nome. *(Módulo 03)*

**Classe abstrata**: classe que não pode ser instanciada e serve de base, podendo exigir métodos das filhas. *(Módulo 13)*

**Classe mãe e classe filha**: a filha declara `extends` e recebe os campos e métodos da mãe, podendo acrescentar ou substituir. *(Módulo 11)*

**Classe utilitária**: classe que só tem membros `static` e um `private constructor`, usada para agrupar funções e constantes relacionadas. *(Módulo 07)*

**Code smell**: sinal de que um código pede refatoração, como repetição ou números sem nome. *(Módulo 16)*

**Construtor**: o método chamado na hora do `new`, responsável por inicializar o objeto. Em TypeScript tem sempre o nome `constructor` e não declara tipo de retorno. *(Módulo 03)*

**Contrato**: o conjunto de membros que uma interface exige. *(Módulo 14)*

## E

**Encapsulamento**: proteger os dados do objeto (`private`) e controlar o acesso por métodos e acessores. Impede que qualquer parte do programa mexa direto no atributo. *(Módulo 05)*

**Entrada de dados (`readline`)**: leitura do que a pessoa digita no terminal, feita com `node:readline/promises`. *(Módulo 09)*

**Estreitamento (narrowing)**: o `tsc` passa a enxergar um tipo mais específico dentro de um `if` que o testa, por exemplo com `instanceof`. *(Módulo 12)*

**Exceção**: um erro lançado com `throw`, que interrompe a execução até alguém capturá-lo. *(Módulo 15)*

## F

**`finally`**: bloco que executa com ou sem erro. *(Módulo 15)*

**Função de seta**: forma curta de escrever uma função, `(a) => a.idade`. Muito usada com `find`, `filter` e `map`. *(Módulo 08)*

## G

**Generics**: tipo que recebe outro tipo entre `<` e `>`, como `Array<Aluno>` e `Map<string, number>`. *(Módulo 08)*

**Getter e Setter**: acessores escritos com `get` e `set`, que de fora parecem um atributo (`pessoa.nome`) mas executam um método. Um `get` sem `set` cria uma propriedade só de leitura. *(Módulo 05)*

**Guarda de tipo**: função com retorno `valor is Tipo`. Quando devolve `true`, o `tsc` passa a tratar o valor como aquele tipo. *(Módulo 07)*

## H

**Herança**: mecanismo que modela a relação "é um", reunindo o que é comum numa classe mãe. *(Módulo 11)*

## I

**Igualdade (`===`)**: entre objetos, `===` compara referências, então dois objetos com o mesmo conteúdo criados separadamente são diferentes. Para comparar por conteúdo, escrevemos um método próprio. *(Módulo 10)*

**`implements`**: declara que uma classe cumpre uma interface, e o `tsc` confere. *(Módulo 14)*

**`import type`**: forma de importar algo que só existe para o `tsc`, como `interface` e `type`: `import type { Aluno } from "../types/Aluno.ts";`. O caminho termina sempre em `.ts`. *(Módulo 01)*

**Inferência de tipo**: o TypeScript descobre o tipo sozinho quando o valor deixa isso óbvio: `const idade = 20` já é um `number`. *(Módulo 01)*

**`instanceof`**: pergunta, na execução, se um objeto foi criado a partir de uma classe. *(Módulo 10)*

**Interface**: descreve o que um objeto precisa ter, sem implementação. Some antes da execução. *(Módulo 14)*

**Interface como contrato**: uma `interface` que declara métodos sem implementação, e quem usa `implements` é obrigado a escrevê-los. Uma classe pode implementar várias. *(Módulo 14)*

## L

**Ligação dinâmica**: a versão do método é escolhida na execução, conforme o objeto real. *(Módulo 12)*

**Lista (array)**: sequência de valores do mesmo tipo, que cresce conforme necessário (`Aluno[]`) e costuma ser percorrida com `for...of`. *(Módulo 01)*

## M

**`Map`**: coleção de pares chave e valor, para buscar pela chave. `get` devolve `undefined` quando a chave não existe. *(Módulo 08)*

**Método**: uma ação que o objeto sabe realizar, geralmente usando os próprios atributos. `calcularImc()` é um método de `Pessoa`. *(Módulo 03)*

**Método abstrato**: assinatura sem corpo que toda filha concreta é obrigada a implementar. *(Módulo 13)*

**Método estático de fábrica**: método `static` que monta e devolve um objeto da própria classe, com um nome que explica o que está sendo criado (`Desconto.fixo(15)`). Costuma ser combinado com um `private constructor`. *(Módulo 04)*

**Modo estrito (`strict`)**: configuração do `tsc` que liga as verificações mais rígidas, como atributo sem valor inicial e uso indevido de `undefined`. Está ligado em toda a trilha. *(Módulo 00)*

**Módulo (arquivo)**: em TypeScript cada arquivo é um módulo, e o que está nele só aparece para os outros se for exportado com `export` e trazido com `import`. *(Módulo 01)*

## O

**Objeto (ou instância)**: um exemplar concreto criado a partir da classe com `new`, com valores próprios. Mudar um objeto não afeta o outro. *(Módulo 03)*

**`override`**: marca um método que substitui o da classe mãe, e faz o `tsc` conferir isso. *(Módulo 11)*

## P

**Parâmetro com valor padrão**: parâmetro que ganha um valor quando quem chama o omite, como em `altura: number = 1.70`. *(Módulo 04)*

**Polimorfismo**: tratar objetos de tipos diferentes pelo tipo comum, cada um respondendo à sua maneira. *(Módulo 12)*

**`private` e `#campo`**: duas formas de esconder um atributo. `private` é uma conferência do `tsc` e some na execução, enquanto `#campo` é do próprio JavaScript e vale também quando o programa roda. *(Módulo 05)*

**Promise**: objeto que representa um valor que ainda vai chegar. Seu tipo diz o que vem dentro: `Promise<string>`. *(Módulo 09)*

**`protected`**: visível na própria classe e nas filhas. *(Módulo 11)*

## R

**`Record`**: tipo de um objeto com uma entrada para cada chave de uma união. *(Módulo 16)*

**`reduce`**: percorre um array acumulando um único resultado. *(Módulo 13)*

**Refatoração**: mudar a estrutura de um código sem mudar o que ele faz. *(Módulo 16)*

**Referência**: o endereço de um objeto, que é o que a variável guarda. Atribuir ou passar para uma função copia o endereço, não o objeto. *(Módulo 10)*

## S

**`Set`**: coleção que não repete valores. *(Módulo 08)*

**Sobrecarga (overload)**: várias formas de chamar o mesmo método ou construtor. Em TypeScript são assinaturas sem corpo seguidas de uma única implementação, conferidas só pelo `tsc`. *(Módulo 04)*

**Sobrescrita (override)**: a classe filha dá um corpo novo a um método da mãe, com assinatura compatível. *(Módulo 12)*

**`static`**: marca membros que pertencem à classe, e não a cada objeto. Aparece nos métodos de fábrica do módulo 04 e é aprofundado no módulo 07. *(Módulo 04)*

**`static readonly`**: constante da classe. O `tsc` impede reatribuí-la, mas a proteção desaparece na execução. *(Módulo 07)*

**`super`**: acesso à classe mãe: `super(...)` chama o construtor dela e `super.metodo()` chama a versão dela de um método. *(Módulo 11)*

## T

**`this`**: referência ao próprio objeto. Em TypeScript é obrigatório para acessar qualquer atributo ou método dele (`this.nome`). *(Módulo 03)*

**Tipagem estrutural**: o TypeScript considera compatíveis os tipos que têm o mesmo formato, sem olhar o nome. *(Módulo 10)*

**Tipo**: uma regra que diz que valores um dado aceita, como `string`, `number` e `boolean`. O `tsc` confere os tipos antes de o programa rodar, e eles desaparecem na execução. *(Módulo 01)*

**`toString()`**: método que devolve o objeto em forma de texto, chamado sozinho em `` `${objeto}` `` e `String(objeto)`. Já `console.log(objeto)` não o chama: o Node mostra os campos guardados. *(Módulo 05)*

**`try`/`catch`**: o trecho que pode falhar e o tratamento da falha. *(Módulo 15)*

**`tsc` e `node`**: o `tsc` verifica os tipos sem executar nada, e o `node` executa o arquivo apagando os tipos sem conferi-los. Por isso verificamos antes de executar. *(Módulo 00)*

## U

**União discriminada**: união de formatos de objeto que têm um campo em comum dizendo qual é qual. *(Módulo 12)*

**União literal**: um tipo que aceita só alguns valores exatos: `type Situacao = "aprovado" | "reprovado"`. *(Módulo 01)*

**`unknown`**: tipo de um valor sobre o qual nada se sabe; é preciso conferir antes de usar. O `catch` recebe um. *(Módulo 15)*

## V

**Validação**: conferir o sentido de um valor antes de aceitá-lo, no setter e no construtor. O tipo só confere a forma: `-50` e `NaN` são `number`. *(Módulo 06)*
