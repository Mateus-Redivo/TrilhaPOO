# Módulo 13 — Abstração

Qual é a área de "uma forma geométrica"? A pergunta não faz sentido sem saber se é um círculo ou um retângulo. `Forma` é um conceito, não uma coisa completa, e o TypeScript tem um recurso exatamente para isso: classes e membros abstratos.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Declarar uma classe `abstract` com métodos e `get` abstratos
- [ ] Explicar por que `new` numa classe abstrata não compila
- [ ] Programar contra o tipo abstrato (`Forma[]`) em vez do concreto
- [ ] Somar e comparar valores de uma lista com `reduce`

## Pré-requisitos

[Módulo 12](../modulo-12-sobrescrita-e-polimorfismo/) concluído.

## Conceito

### Classe abstrata: o molde que não fabrica sozinho

```ts
export abstract class Forma {
    abstract get nome(): string;   // Sem corpo: cada filha responde
    abstract area(): number;

    descricao(): string {          // Com corpo: todas herdam pronto
        return `${this.nome} | area: ${this.area().toFixed(2)}`;
    }
}
```

- `new Forma()` não compila. Só as filhas concretas podem ser instanciadas.
- Cada membro `abstract` é uma obrigação: sem `area()`, a classe `Circulo` nem passa no `tsc`.
- A filha implementa o membro. O `override` aqui é opcional para o `tsc`, mas o curso o escreve: se você errar o nome, o erro aparece na linha certa.
- Um método concreto pode chamar um abstrato, porque na execução o objeto é sempre uma filha completa.

```mermaid
classDiagram
    class Forma {
        <<abstract>>
        +cor : string
        +nome()* string
        +area()* number
        +perimetro()* number
        +descricao() string
    }
    class Circulo {
        +raio : number
        +area() number
        +perimetro() number
    }
    class Retangulo {
        +largura : number
        +altura : number
        +area() number
        +perimetro() number
    }
    Forma <|-- Circulo
    Forma <|-- Retangulo
```

### Por que não devolver 0 na classe mãe?

Seria possível deixar `Forma` concreta, com `area()` devolvendo `0`, e esperar que cada filha sobrescreva. Se uma filha nova **esquecer**, o programa roda e entrega uma área errada, em silêncio. Com `abstract`, o esquecimento vira erro antes de qualquer execução. Errar cedo é mais barato.

### Programar contra o conceito

Um `Forma[]` aceita qualquer forma, inclusive as que ainda não existem. Quem percorre a lista conhece só o que `Forma` promete:

```ts
const areaTotal = formas.reduce((soma, forma) => soma + forma.area(), 0);
```

`reduce` percorre o array acumulando um resultado. A função recebe o acumulado e o item da vez; o segundo argumento (`0`) é o valor inicial.

### Quem garante o abstract

Como o `private`, o `abstract` é uma conferência do `tsc` e desaparece na execução. Por isso rodar `npx tsc --noEmit` antes do `node` faz parte do trabalho: sem ele, um `new Forma()` só apareceria como um erro estranho no meio do programa.

| | Classe comum | Classe abstrata |
| --- | --- | --- |
| Aceita `new` | Sim | Não |
| Métodos com corpo | Sim | Sim |
| Métodos sem corpo | Não | Sim, marcados `abstract` |

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [model/Forma.ts](exemplo/model/Forma.ts): a classe abstrata, com um `get` e dois métodos a cumprir.
- [model/Circulo.ts](exemplo/model/Circulo.ts) e [model/Retangulo.ts](exemplo/model/Retangulo.ts): as fórmulas de cada uma.
- [app/TesteFormas.ts](exemplo/app/TesteFormas.ts): lista mista, soma e maior área.

```bash
npx tsc --noEmit
node modulo-13-abstracao/exemplo/app/TesteFormas.ts
```

Roteiro de leitura:

1. Em `Forma.ts`, separe o que é obrigação do que já vem pronto.
2. Repare que `descricao()` nunca é sobrescrito e mesmo assim muda de forma para forma.
3. Leia os dois `reduce` e diga o que cada um acumula.
4. Experimente: crie um `Triangulo` e veja o `tsc` listar o que falta antes de você terminar.

### Experimente quebrar

| Sabotagem | O que acontece |
| --- | --- |
| Instanciar a classe abstrata: `new Forma()` | `TS2511: Cannot create an instance of an abstract class.` |
| Criar `Triangulo` sem implementar nada | `TS2654: Non-abstract class 'Triangulo' is missing implementations for the following members of 'Forma': 'nome', 'area', 'perimetro'.` |
| Errar o nome: `override aera()` | `TS4113: This member cannot have an 'override' modifier because it is not declared in the base class 'Forma'.` |
| Declarar um método `abstract` numa classe comum | `TS1244: Abstract methods can only appear within an abstract class.` |

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-13/exNN/`.

1. [EXERCICIO-01-meios-de-transporte.md](exercicios/EXERCICIO-01-meios-de-transporte.md) (fixação): sua primeira classe abstrata.
2. [EXERCICIO-02-formas-tridimensionais.md](exercicios/EXERCICIO-02-formas-tridimensionais.md) (aplicação): vários membros abstratos e uma soma sobre a lista.
3. [EXERCICIO-03-funcionarios.md](exercicios/EXERCICIO-03-funcionarios.md) (desafio): folha de pagamento juntando o bloco inteiro.

## Auto-avaliação

- [ ] Sei explicar por que `new Forma()` não deve existir
- [ ] Sei o que ganho ao declarar `Forma[]` no lugar de `Circulo[]`
- [ ] Sei por que um método abstrato é mais seguro que um valor padrão sem sentido
- [ ] Sei somar um valor de todos os itens com `reduce`

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| `Cannot create an instance of an abstract class` | Tentou `new` na classe abstrata. Instancie uma filha |
| `Non-abstract class does not implement inherited abstract member` | A filha esqueceu uma obrigação |
| Achar que classe abstrata não pode ter código | Pode: só os membros `abstract` ficam sem corpo |
| `reduce` sem valor inicial para somar números de objetos | O primeiro objeto vira o acumulado. Passe o `0` |

---

Anterior: [Módulo 12 — Sobrescrita e polimorfismo](../modulo-12-sobrescrita-e-polimorfismo/) | Próximo: [Módulo 14 — Interfaces](../modulo-14-interfaces/)
