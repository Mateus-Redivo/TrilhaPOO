# Módulo 12 — Sobrescrita e polimorfismo

No módulo de herança você já sobrescreveu métodos. Agora vem a recompensa: quando várias classes filhas sobrescrevem o mesmo método, uma única linha de código passa a se comportar de um jeito para cada tipo de objeto.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Diferenciar sobrecarga de sobrescrita sem hesitar
- [ ] Tratar uma lista de tipos diferentes pelo tipo comum
- [ ] Explicar como a versão do método é escolhida na execução
- [ ] Estreitar um tipo com `instanceof` e saber quando isso é um mau sinal

## Pré-requisitos

[Módulo 11](../modulo-11-heranca/) concluído, e as assinaturas de sobrecarga do [módulo 04](../modulo-04-construtores-e-sobrecarga/).

## Conceito

### Sobrecarga e sobrescrita lado a lado

| | Sobrecarga (overload) | Sobrescrita (override) |
| --- | --- | --- |
| Onde | Na mesma classe | Entre mãe e filha |
| O que é | Várias assinaturas, **um** corpo | Um corpo **novo** com o mesmo nome |
| Parâmetros | Diferentes | Compatíveis com os da mãe |
| Quem decide | O `tsc`, na verificação | O objeto, na execução |
| Marca no código | Assinaturas sem corpo | `override` |

### Polimorfismo: uma linha, vários comportamentos

```ts
const veiculos: Veiculo[] = [new Carro("Corolla"), new Moto("CG")];

for (const veiculo of veiculos) {
    veiculo.acelerar(10);   // Qual acelerar?
}
```

A mesma linha executa a versão de `Carro` na primeira volta e a de `Moto` na segunda. O que decide é o objeto criado no `new`, não o tipo da variável.

```mermaid
flowchart TD
    A["veiculo.acelerar(10)"] --> B{"Qual objeto<br>esta na variavel?"}
    B -->|"Carro"| C["executa Carro.acelerar"]
    B -->|"Moto"| D["executa Moto.acelerar"]
    B -->|"Veiculo"| E["executa Veiculo.acelerar"]
```

O ganho: amanhã alguém cria `Caminhao extends Veiculo` e este `for` continua funcionando **sem mudar uma linha**.

O mesmo vale para o `this`. Um método escrito na mãe que chama `this.som()` executa o `som()` da filha:

```ts
emitirSom(): void {
    console.log(`${this.nome} diz: ${this.som()}`);
}
```

### A assinatura precisa continuar compatível

Quem usa o tipo `Veiculo` chama `acelerar` com um número. A filha não pode passar a exigir um texto nem um segundo parâmetro obrigatório: o `tsc` recusa. A filha pode **ignorar** um parâmetro, nunca exigir mais.

### Estreitamento com instanceof

Dentro de um `if` com `instanceof`, o `tsc` passa a enxergar o tipo mais específico:

```ts
if (veiculo instanceof Moto) {
    veiculo.empinar();   // Aqui veiculo é Moto
}
```

Fora do `if`, `empinar` não existe para um `Veiculo`.

> **Cheiro de código:** uma escada `if (v instanceof Carro) ... else if (v instanceof Moto) ...` em que cada ramo faz a "mesma coisa" de um jeito diferente. Ela cresce a cada tipo novo. O lugar disso é um método sobrescrito, e essa troca é uma das refatorações do [módulo 16](../modulo-16-refatoracao/).

### Outro caminho do TypeScript: união discriminada

Quando os tipos são poucos, fixos e só carregam dados, o TypeScript permite descrevê-los como uma união, com um campo que diz qual é qual:

```ts
type Forma =
    | { tipo: "circulo"; raio: number }
    | { tipo: "quadrado"; lado: number };

function area(forma: Forma): number {
    switch (forma.tipo) {
        case "circulo":
            return 3.14 * forma.raio ** 2;
        case "quadrado":
            return forma.lado ** 2;
        default: {
            // Se uma forma nova ficar sem case, esta linha não compila
            const faltou: never = forma;
            return faltou;
        }
    }
}
```

| Situação | Prefira |
| --- | --- |
| Surgem tipos novos com frequência | Classes e polimorfismo |
| Os tipos são fixos e surgem operações novas | União discriminada |

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [model/Veiculo.ts](exemplo/model/Veiculo.ts): a mãe, com `buzinar(vezes = 1)`.
- [model/Carro.ts](exemplo/model/Carro.ts) e [model/Moto.ts](exemplo/model/Moto.ts): duas sobrescritas de `acelerar`.
- [app/TestePolimorfismo.ts](exemplo/app/TestePolimorfismo.ts): uma lista misturando os tipos.

```bash
npx tsc --noEmit
node modulo-12-sobrescrita-e-polimorfismo/exemplo/app/TestePolimorfismo.ts
```

Roteiro de leitura:

1. Antes de rodar, preveja a saída do primeiro laço.
2. Repare que `Veiculo` não conhece `Carro` nem `Moto`.
3. No terceiro laço, passe o mouse sobre `veiculo` dentro e fora do `if` e compare o tipo mostrado pelo editor.
4. Experimente: crie `Caminhao`, coloque-o na lista e comprove que os laços não mudaram.

### Experimente quebrar

| Sabotagem | O que acontece |
| --- | --- |
| Trocar o tipo do parâmetro ao sobrescrever `acelerar` | `TS2416: Property 'acelerar' in type 'Trem' is not assignable to the same property in base type 'Veiculo'.` |
| Chamar `empinar()` numa variável do tipo `Veiculo` | `TS2339: Property 'empinar' does not exist on type 'Veiculo'.` |
| Escrever dois métodos `frear` com corpos diferentes | `TS2393: Duplicate function implementation.` |
| Acrescentar uma forma à união e esquecer o `case` | `TS2322: Type '{ tipo: "triangulo"; }' is not assignable to type 'never'.` |

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-12/exNN/`.

1. [EXERCICIO-01-instrumentos.md](exercicios/EXERCICIO-01-instrumentos.md) (fixação): sobrecarga e sobrescrita lado a lado.
2. [EXERCICIO-02-animais.md](exercicios/EXERCICIO-02-animais.md) (aplicação): a mãe chamando o método que a filha troca.
3. [EXERCICIO-03-central-de-notificacoes.md](exercicios/EXERCICIO-03-central-de-notificacoes.md) (desafio): um tipo novo sem mudar código pronto.

## Auto-avaliação

- [ ] Diferencio sobrecarga de sobrescrita em qualquer código que me mostrarem
- [ ] Sei prever qual versão roda em `const v: Veiculo = new Moto("CG"); v.acelerar(10);`
- [ ] Escrevi um laço que trata tipos diferentes sem perguntar qual é qual
- [ ] Sei quando uma união discriminada resolve melhor que herança

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| Achar que o tipo da variável escolhe o método | Quem escolhe é o objeto criado no `new` |
| Escrever dois métodos com o mesmo nome e corpos diferentes | Não existe. Use um corpo com assinaturas de sobrecarga ou valor padrão |
| Mudar os parâmetros ao sobrescrever | A filha precisa aceitar o que a mãe aceita |
| Chamar um método da filha pela variável do tipo da mãe | O `tsc` só garante o que a mãe tem. Estreite com `instanceof` ou repense o desenho |

---

Anterior: [Módulo 11 — Herança](../modulo-11-heranca/) | Próximo: [Módulo 13 — Abstração](../modulo-13-abstracao/)
