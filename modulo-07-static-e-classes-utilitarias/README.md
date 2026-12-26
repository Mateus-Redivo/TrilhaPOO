# Módulo 07 — static e classes utilitárias

No módulo anterior cada regra de validação morava dentro de um setter. Se dez classes do sistema validassem idade, a regra "entre 0 e 150" apareceria dez vezes, e corrigi-la exigiria lembrar dos dez lugares. Agora a regra ganha um endereço único, e você descobre que a própria classe também pode ter dados e comportamentos. Este módulo é denso: além do `static`, ele apresenta duas formas de lidar com valores fixos em TypeScript.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Diferenciar um membro da classe (`static`) de um membro do objeto
- [ ] Criar constantes com `static readonly` e explicar quem as protege
- [ ] Decidir entre uma classe utilitária e um arquivo de funções exportadas
- [ ] Representar um conjunto fechado de valores com `as const`

## Pré-requisitos

[Módulo 06](../modulo-06-validacao-e-integridade/) concluído. Você também já usou `static` nos métodos de fábrica e o `private constructor`, no [módulo 04](../modulo-04-construtores-e-sobrecarga/).

## Conceito

### Da classe ou do objeto?

Pense numa forma de bolo. O sabor é de cada bolo, mas o tamanho gravado no metal é da forma, e existe antes do primeiro bolo. Em uma classe, o que é `static` fica na forma.

```ts
export class Pessoa {
    static readonly ALTURA_PADRAO: number = 1.7;   // Da classe

    private _nome: string = "Sem nome";            // De cada objeto
}

Pessoa.ALTURA_PADRAO;   // Acesso pelo nome da classe, sem new
```

| | Membro de instância | Membro `static` |
| --- | --- | --- |
| Pertence a | Cada objeto | A classe |
| Quantas cópias | Uma por objeto | Uma só |
| Como acessar | `pessoa.nome` | `Pessoa.ALTURA_PADRAO` |
| Precisa de `new` | Sim | Não |

### Um dado compartilhado

Um campo `static` pode mudar. Como existe uma cópia só, ele serve para o que diz respeito a **todos** os objetos, como um contador:

```ts
export class Pessoa {
    private static _totalCriadas: number = 0;

    constructor() {
        Pessoa._totalCriadas++;          // Todas somam no mesmo lugar
    }

    static get totalCriadas(): number {  // Consulta sim, alteração não
        return Pessoa._totalCriadas;
    }
}
```

As ferramentas do módulo 05 continuam valendo: `private` e `get` funcionam com `static` também.

### static readonly: a constante da classe

`readonly` impede reatribuir. Junto com `static`, forma a constante da classe, escrita em MAIÚSCULAS por convenção. Ela dá nome a um número que, solto no código, ninguém saberia explicar.

Quem protege a constante é o `tsc`. Assim como o `private`, o `readonly` desaparece na execução:

```ts
Pessoa.ALTURA_PADRAO = 2;                       // TS2540: o tsc recusa
Object.assign(Pessoa, { ALTURA_PADRAO: 9 });    // Passa no tsc, e o valor muda
```

Ninguém escreve a segunda linha por acidente, então o `readonly` basta para o dia a dia. Se um objeto precisar ficar trancado também na execução, existe o `Object.freeze(objeto)`.

### Classe utilitária ou arquivo de funções?

Uma regra como "idade entre 0 e 150" não depende de nenhum objeto. Há dois jeitos de guardá-la:

```ts
// Classe utilitária: regras e limites agrupados sob um nome
export class Validacoes {
    static readonly IDADE_MAXIMA = 150;

    private constructor() {}             // Ninguém cria um objeto Validacoes

    static idadeValida(idade: number): boolean {
        return Number.isInteger(idade) && idade >= 0 && idade <= Validacoes.IDADE_MAXIMA;
    }
}
```

```ts
// Arquivo de funções: cada arquivo já é um módulo, não precisa de classe
export function formatarAltura(altura: number): string {
    return `${altura.toFixed(2)} m`;
}
```

| Use | Quando |
| --- | --- |
| Funções exportadas | As funções são independentes. É o caso mais comum em TypeScript |
| Classe com `static` | Há constantes e funções que só fazem sentido juntas, ou estado compartilhado |

Cuidado com a tentação: se **tudo** no programa é `static`, você voltou ao estilo procedural do módulo 02.

### O `this` dentro de um método static

Num método `static`, `this` aponta para a classe. Funciona enquanto você chama `Validacoes.idadeValida(30)`, mas quebra se o método for guardado numa variável:

```ts
const validar = Validacoes.idadeValida;
validar(30);   // Se o método usar this: TypeError na execução, e o tsc não avisa
```

Regra de ouro: **dentro de um método `static`, escreva o nome da classe** (`Validacoes.IDADE_MAXIMA`).

### Conjunto fechado de valores: `as const`

A faixa etária só pode ser criança, adolescente ou adulto. No módulo 01 você resolveu isso com união literal. Quando o programa também precisa dos valores **na execução** (para comparar ou devolver sem digitar o texto), junte um objeto com `as const`:

```ts
export const FAIXA_ETARIA = {
    CRIANCA: "crianca",
    ADOLESCENTE: "adolescente",
    ADULTO: "adulto",
} as const;

export type FaixaEtaria = (typeof FAIXA_ETARIA)[keyof typeof FAIXA_ETARIA];
// "crianca" | "adolescente" | "adulto"
```

`as const` diz ao `tsc` que os valores não mudam: `ADULTO` é do tipo `"adulto"`, e não um `string` qualquer. A última linha se lê de dentro para fora:

| Trecho | Significa |
| --- | --- |
| `typeof FAIXA_ETARIA` | O tipo do objeto |
| `keyof typeof FAIXA_ETARIA` | Os nomes das chaves: `"CRIANCA" \| "ADOLESCENTE" \| "ADULTO"` |
| `(...)[...]` | Os tipos dos valores guardados nessas chaves |

O TypeScript também tem a palavra `enum`, mas esta trilha não a usa: ela gera código próprio, e o `node` só sabe apagar tipos (`TS1294`).

### Quando o texto vem de fora

Um `string` digitado por alguém não é um `FaixaEtaria`. Para conferir e avisar o `tsc` ao mesmo tempo, a função declara o retorno como `texto is FaixaEtaria`:

```ts
function faixaValida(texto: string): texto is FaixaEtaria {
    return (
        texto === FAIXA_ETARIA.CRIANCA ||
        texto === FAIXA_ETARIA.ADOLESCENTE ||
        texto === FAIXA_ETARIA.ADULTO
    );
}
```

Dentro de um `if (faixaValida(texto))`, o `tsc` passa a tratar `texto` como `FaixaEtaria`. Isso se chama **guarda de tipo**. Você vai usá-la no exercício 03.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [types/FaixaEtaria.ts](exemplo/types/FaixaEtaria.ts): o conjunto fechado, com objeto e tipo.
- [util/Validacoes.ts](exemplo/util/Validacoes.ts): classe utilitária com os limites e as regras.
- [util/formatacao.ts](exemplo/util/formatacao.ts): uma função solta, sem classe.
- [model/Pessoa.ts](exemplo/model/Pessoa.ts): constante, contador da classe e setters que perguntam a `Validacoes`.
- [app/TesteStatic.ts](exemplo/app/TesteStatic.ts): usa membros da classe antes e depois de criar objetos.

```bash
npx tsc --noEmit
node modulo-07-static-e-classes-utilitarias/exemplo/app/TesteStatic.ts
```

Roteiro de leitura:

1. Em `Pessoa.ts`, separe o que é da classe e o que é do objeto.
2. Compare o setter de `idade` com o do módulo 06. Onde foi parar a regra?
3. Antes de rodar, preveja o total de pessoas nos blocos 1 e 2.
4. Experimente: mude `IDADE_MAXIMA` para `18` e rode. Quantas linhas você precisou alterar?

### Experimente quebrar

| Sabotagem | O que acontece |
| --- | --- |
| Escrever `new Validacoes()` | `TS2673: Constructor of class 'Validacoes' is private and only accessible within the class declaration.` |
| Escrever `Pessoa.ALTURA_PADRAO = 2` | `TS2540: Cannot assign to 'ALTURA_PADRAO' because it is a read-only property.` |
| Escrever `davi.totalCriadas` | `TS2576: Property 'totalCriadas' does not exist on type 'Pessoa'. Did you mean to access the static member 'Pessoa.totalCriadas' instead?` |
| Escrever `Pessoa.idade` | `TS2339: Property 'idade' does not exist on type 'typeof Pessoa'.` |
| Escrever `const f: FaixaEtaria = "idoso"` | `TS2322: Type '"idoso"' is not assignable to type 'FaixaEtaria'.` |
| Trocar o objeto por `enum` | `TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.` |

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-07/exNN/`.

1. [EXERCICIO-01-conversor-de-moeda.md](exercicios/EXERCICIO-01-conversor-de-moeda.md) (fixação): uma classe utilitária usada por uma classe de domínio.
2. [EXERCICIO-02-termostato.md](exercicios/EXERCICIO-02-termostato.md) (aplicação): uma regra que depende de dois atributos ao mesmo tempo.
3. [EXERCICIO-03-assinatura-de-streaming.md](exercicios/EXERCICIO-03-assinatura-de-streaming.md) (desafio): conjunto fechado, guarda de tipo e valores padrão sem repetição.

## Auto-avaliação

- [ ] Sei decidir se um dado é da classe ou do objeto
- [ ] Sei explicar o que o `readonly` garante e o que não garante
- [ ] Sei quando uma função solta é melhor que uma classe utilitária
- [ ] Sei criar um objeto `as const` e o tipo com os valores dele

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| Colocar `static` em tudo | Programa procedural disfarçado de POO |
| Guardar num `static` um dado que é de cada objeto | Todos passam a dividir o mesmo valor: o último que escreve vence |
| Usar `this` num método `static` e passar o método adiante | `TypeError` na execução, sem aviso do `tsc` |
| Esquecer o `as const` | O `tsc` entende os valores como `string`, e o tipo deixa de limitar |
| Repetir o número da constante em outro ponto | Quando a regra mudar, uma das cópias fica para trás |

Este módulo fecha a fase Objetos bem protegidos. Antes de seguir, vale fazer a [revisão da fase](../revisoes/README.md), que mistura o que ela ensinou.

---

Anterior: [Módulo 06 — Validação e integridade](../modulo-06-validacao-e-integridade/) | Próximo: [Módulo 08 — Coleções](../modulo-08-colecoes/)
