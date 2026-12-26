# Módulo 14 — Interfaces

A classe abstrata tem um limite: cada classe estende **uma** mãe só. E quando dois tipos sem parentesco nenhum precisam ser tratados do mesmo jeito? A resposta é a interface: um contrato puro.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Declarar uma interface e cumpri-la com `implements`
- [ ] Assinar mais de um contrato na mesma classe
- [ ] Usar polimorfismo por interface (`Pagavel[]`)
- [ ] Explicar o que uma interface é e deixa de ser na execução
- [ ] Decidir entre classe abstrata, interface e `type`

## Pré-requisitos

[Módulo 13](../modulo-13-abstracao/) concluído.

## Conceito

### O contrato

Uma interface declara **o que** precisa existir, nunca como:

```ts
export interface Pagavel {
    readonly nome: string;
    pagamento(): number;
}

export class FuncionarioClt implements Pagavel {
    // É obrigado a ter nome e pagamento()
}
```

Uma propriedade do contrato pode ser cumprida por um campo ou por um `get`.

### O problema que a interface resolve

Um funcionário recebe salário fixo; um freelancer recebe por hora. Inventar uma classe mãe para os dois seria artificial, mas a folha de pagamento precisa tratá-los igual:

```mermaid
classDiagram
    class Pagavel {
        <<interface>>
        +nome : string
        +pagamento() number
    }
    class Avaliavel {
        <<interface>>
        +avaliar(nota)
        +media() number
    }
    class FuncionarioClt {
        +pagamento() number
    }
    class Freelancer {
        +pagamento() number
        +avaliar(nota)
        +media() number
    }
    Pagavel <|.. FuncionarioClt
    Pagavel <|.. Freelancer
    Avaliavel <|.. Freelancer
```

`Freelancer` assina **dois** contratos, o que herança de classes não permite:

```ts
export class Freelancer implements Pagavel, Avaliavel { }
```

Uma interface também pode juntar outras: `interface Estudio extends Reproduzivel, Gravavel {}`.

### O que vale é o formato

A tipagem estrutural do [módulo 10](../modulo-10-igualdade-de-objetos/) vale aqui: qualquer objeto com o formato pedido **é** um `Pagavel`, mesmo sem `implements`.

```ts
const bolsa: Pagavel = { nome: "Bolsa", pagamento: () => 1500 };
```

O `implements` serve para o `tsc` cobrar o contrato **na própria classe**, em vez de só reclamar mais tarde, onde o objeto for usado.

### Na execução a interface não existe

Interfaces são apagadas antes de o programa rodar. Não há `instanceof Pagavel`. Para descobrir se um objeto tem uma capacidade, pergunte pelo membro:

```ts
if ("avaliar" in item) { }
```

Por isso a importação de uma interface usa `import type`, e uma interface não guarda constantes nem corpo de método. Constante vai num `export const`; comportamento comum vai numa função que recebe a interface:

```ts
export function reconectar(aparelho: Conectavel): void { }
```

### Classe abstrata, interface ou type?

| Pergunta | Se sim |
| --- | --- |
| As classes compartilham campos e código pronto? | Classe abstrata |
| Só preciso garantir que certos membros existam? | Interface |
| Tipos sem parentesco precisam da mesma capacidade? | Interface |
| Uma classe precisa de mais de um contrato? | Interface |
| O tipo é uma união, como `"pix" \| "boleto"`? | `type`, porque interface não faz união |

Interfaces costumam nomear **capacidades**: `Pagavel`, `Avaliavel`, `Conectavel`.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [types/Pagavel.ts](exemplo/types/Pagavel.ts) e [types/Avaliavel.ts](exemplo/types/Avaliavel.ts): os contratos.
- [model/FuncionarioClt.ts](exemplo/model/FuncionarioClt.ts): um contrato.
- [model/Freelancer.ts](exemplo/model/Freelancer.ts): dois.
- [app/TestePagamentos.ts](exemplo/app/TestePagamentos.ts): a folha polimórfica e um objeto sem classe.

```bash
npx tsc --noEmit
node modulo-14-interfaces/exemplo/app/TestePagamentos.ts
```

Roteiro de leitura:

1. Leia os contratos: nenhum membro tem corpo.
2. Compare como cada classe calcula `pagamento()`.
3. Repare que `bolsa` entra na folha sem ser de classe nenhuma.
4. Experimente: tire o `implements Pagavel` de `FuncionarioClt` e rode o `tsc`. Ainda passa? Explique.

### Experimente quebrar

| Sabotagem | O que acontece |
| --- | --- |
| Assinar o contrato sem escrever `pagamento()` | `TS2420: Class 'Estagiario' incorrectly implements interface 'Pagavel'.` |
| Instanciar a interface: `new Pagavel()` | `TS2693: 'Pagavel' only refers to a type, but is being used as a value here.` |
| Passar um objeto sem `nome` como `Pagavel` | `TS2741: Property 'nome' is missing in type '{ pagamento: () => number; }' but required in type 'Pagavel'.` |
| Importar a interface sem `type` | `TS1484: 'Pagavel' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.` |

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-14/exNN/`.

1. [EXERCICIO-01-formas-de-pagamento.md](exercicios/EXERCICIO-01-formas-de-pagamento.md) (fixação): uma interface para classes sem parentesco.
2. [EXERCICIO-02-dispositivos.md](exercicios/EXERCICIO-02-dispositivos.md) (aplicação): duas capacidades e uma função comum.
3. [EXERCICIO-03-central-multimidia.md](exercicios/EXERCICIO-03-central-multimidia.md) (desafio): interfaces combinadas e uma constante.

## Auto-avaliação

- [ ] Sei escrever uma interface e cumpri-la sem olhar o exemplo
- [ ] Sei por que um objeto sem `implements` pode ser aceito
- [ ] Sei por que `instanceof` não funciona com interface
- [ ] Sei justificar "abstrata ou interface?" num caso novo

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| `Class incorrectly implements interface` | Assinou o contrato e não cumpriu tudo |
| `only refers to a type, but is being used as a value here` | Usou a interface com `new` ou `instanceof` |
| Esperar que `implements` traga código pronto | Interface não tem corpo. Herança de código é com `extends` |
| Importar a interface sem `type` | Com `verbatimModuleSyntax`, tipos usam `import type` |

Este módulo fecha a fase Reuso e contratos. Antes de seguir, vale fazer a [revisão da fase](../revisoes/README.md), que mistura o que ela ensinou.

---

Anterior: [Módulo 13 — Abstração](../modulo-13-abstracao/) | Próximo: [Módulo 15 — Exceções](../modulo-15-excecoes/)
