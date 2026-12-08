# Módulo 11 — Herança

Cedo ou tarde suas classes começam a repetir atributos e métodos parecidos. A herança é a ferramenta da POO para escrever o comum **uma vez só** e deixar cada classe filha cuidar apenas do que tem de especial.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Criar uma hierarquia com `extends`
- [ ] Chamar o construtor da classe mãe com `super(...)`
- [ ] Sobrescrever métodos com `override` e reaproveitar a versão da mãe com `super.metodo()`
- [ ] Decidir entre `private` e `protected`
- [ ] Explicar a relação "é um"

## Pré-requisitos

[Módulo 10](../modulo-10-igualdade-de-objetos/) concluído.

## Conceito

### A relação "é um"

Herança modela relações do tipo "é um": um carro **é um** veículo. O que todo veículo tem (marca, modelo, acelerar, frear) mora na classe mãe; o que só o carro tem (portas, buzina) mora na filha.

```mermaid
classDiagram
    class Veiculo {
        +marca : string
        +modelo : string
        +ano : number
        #_velocidade : number
        +acelerar(incremento)
        +frear(decremento)
        +exibirInfo()
    }
    class Carro {
        +portas : number
        +combustivel : string
        +acelerar(incremento)
        +tocarBuzina()
        +exibirInfo()
    }
    Veiculo <|-- Carro : extends
```

```ts
export class Carro extends Veiculo { }
```

Antes de usar herança, diga a frase em voz alta. "Carro é um veículo" soa bem. "Motor é um carro" soa errado: o motor é **parte** do carro. Isso é composição, e o carro **tem um** motor como atributo.

### super: falando com a classe mãe

São dois usos:

```ts
constructor(marca: string, modelo: string, ano: number, portas: number, combustivel: string) {
    super(marca, modelo, ano);   // 1) Executa o construtor de Veiculo
    this.portas = portas;
    this.combustivel = combustivel;
}

override exibirInfo(): void {
    super.exibirInfo();          // 2) Reaproveita a versão da mãe...
    console.log(`Portas: ${this.portas}`);   // ...e complementa
}
```

No construtor da filha, o `this` só existe **depois** do `super(...)`. Se a filha não escrever construtor nenhum, ela usa o da mãe.

### override: o cinto de segurança

A palavra `override` diz: "estou substituindo um método que a mãe já tem". Neste curso ela é **obrigatória** (opção `noImplicitOverride` do `tsconfig.json`), e protege nos dois sentidos:

- escreveu `override` num nome que a mãe não tem (um erro de digitação): o `tsc` acusa;
- criou um método com o mesmo nome de um da mãe sem avisar: o `tsc` acusa também.

### private, protected e public

| Modificador | Quem enxerga | Quando usar |
| --- | --- | --- |
| `private` | Só a própria classe | O padrão |
| `protected` | A classe e as filhas | A filha precisa mesmo alterar ou chamar |
| `public` | Todo mundo | A interface do objeto |

No diagrama, `#` indica `protected`. Para **ler**, a filha quase sempre pode usar o `get` público. Um `protected` é um compromisso com as classes filhas: prefira expor um **método** protegido, que mantém a regra, a expor o campo.

> **Cheiro de código:** chamar, no construtor da mãe, um método que a filha sobrescreve. Os campos da filha só são preenchidos depois que o `super(...)` termina, então o método sobrescrito os encontraria como `undefined`.

### instanceof acompanha a hierarquia

Um `Carro` é um `Carro` e também é um `Veiculo`:

```ts
carro instanceof Carro;     // true
carro instanceof Veiculo;   // true
```

Por isso uma variável do tipo `Veiculo` aceita um `Carro`. O próximo módulo explora essa porta.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [model/Veiculo.ts](exemplo/model/Veiculo.ts): a classe mãe.
- [model/Carro.ts](exemplo/model/Carro.ts): herda, sobrescreve `acelerar` e `exibirInfo` e acrescenta a buzina.
- [app/TesteHeranca.ts](exemplo/app/TesteHeranca.ts): exercita tudo.

```bash
npx tsc --noEmit
node modulo-11-heranca/exemplo/app/TesteHeranca.ts
```

Roteiro de leitura:

1. Em `Veiculo.ts`, anote o que toda filha recebe pronto.
2. Em `Carro.ts`, separe o que é herdado, o que é sobrescrito e o que é novo.
3. No programa, preveja qual versão de cada método roda e confira.
4. Experimente: crie uma classe `Caminhao` que estende `Veiculo` sem escrever construtor, e instancie.

### Experimente quebrar

| Sabotagem | O que acontece |
| --- | --- |
| Escrever um construtor na filha sem `super(...)` | `TS2377: Constructors for derived classes must contain a 'super' call.` |
| Errar o nome ao sobrescrever: `override acellerar()` | `TS4117: This member cannot have an 'override' modifier because it is not declared in the base class 'Veiculo'. Did you mean 'acelerar'?` |
| Sobrescrever `frear` sem `override` | `TS4114: This member must have an 'override' modifier because it overrides a member in the base class 'Veiculo'.` |
| Ler o campo `protected` de fora: `carro._velocidade` | `TS2445: Property '_velocidade' is protected and only accessible within class 'Veiculo' and its subclasses.` |
| Chamar um método da filha numa variável do tipo `Veiculo` | `TS2339: Property 'tocarBuzina' does not exist on type 'Veiculo'.` |

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-11/exNN/`.

1. [EXERCICIO-01-moto.md](exercicios/EXERCICIO-01-moto.md) (fixação): mais uma filha para `Veiculo`.
2. [EXERCICIO-02-rpg.md](exercicios/EXERCICIO-02-rpg.md) (aplicação): personagens de RPG com sobrescritas.
3. [EXERCICIO-03-eletrodomesticos.md](exercicios/EXERCICIO-03-eletrodomesticos.md) (desafio): três níveis, com `super` chamando `super`.

## Auto-avaliação

- [ ] Sei explicar a diferença entre "é um" (herança) e "tem um" (composição)
- [ ] Sei o que acontece se o construtor da filha não chamar `super(...)`
- [ ] Usei `super.metodo()` para estender um comportamento sem reescrevê-lo
- [ ] Sei justificar cada `protected` que escrevi

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| `Constructors for derived classes must contain a 'super' call` | O construtor da filha não construiu a parte da mãe |
| `This member must have an 'override' modifier` | O nome já existe na mãe. Marque com `override` ou escolha outro |
| Filha não enxerga um atributo da mãe | Ele é `private`. Use o `get`, ou um método `protected` |
| Redeclarar na filha um campo que a mãe já tem | A mãe já o preencheu. Repasse pelo `super(...)` |
| Herdar só para reaproveitar um método útil | Se "X é um Y" não faz sentido, herança é a ferramenta errada |

---

Anterior: [Módulo 10 — Igualdade de objetos](../modulo-10-igualdade-de-objetos/) | Próximo: [Módulo 12 — Sobrescrita e polimorfismo](../modulo-12-sobrescrita-e-polimorfismo/)
