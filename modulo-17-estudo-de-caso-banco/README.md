# Módulo 17 — Estudo de caso: banco

Hora de ver os conceitos da trilha trabalhando juntos num sistema clássico: um banco com tipos diferentes de conta. Há pouco conceito novo e muita **leitura crítica**: você vai estudar o sistema, entender as decisões e depois corrigir o que ele faz mal.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Ler um sistema completo e explicar o papel de cada classe
- [ ] Reconhecer os conceitos dos módulos anteriores aplicados em conjunto
- [ ] Criticar decisões de projeto com argumentos
- [ ] Estender um sistema sem quebrar o que funciona

## Pré-requisitos

Módulos 03 a 16 concluídos. Este módulo usa todos.

## Conceito

### Ler antes de escrever

Programadores passam mais tempo lendo do que escrevendo. Ler um sistema pronto é como estudar a planta antes de reformar: primeiro quem existe, depois quem fala com quem, e só então o que pode melhorar. Uma boa pergunta para cada classe é "o que deixaria de funcionar se ela sumisse?".

O mesmo vale para uma linha:

```ts
banco.processarMensal(conta);   // Quem decide o que acontece com cada tipo?
```

Duas ferramentas do editor ajudam muito: ir para a definição (F12) e listar todas as referências (Shift+F12).

### O sistema

```mermaid
classDiagram
    class Conta {
        +numero : number
        +titular : string
        -_saldo : number
        +depositar(valor)
        +sacar(valor)
        +toString() string
    }
    class ContaCorrente {
        +descontarTarifaMensal()
    }
    class ContaPoupanca {
        +renderJuros()
    }
    class Banco {
        +processarMensal(conta)
    }
    Conta <|-- ContaCorrente
    Conta <|-- ContaPoupanca
    Banco ..> Conta : usa
```

> Este sistema foi escrito **de propósito** com problemas, como se fosse um código antigo que você herdou. Ele passa no `tsc`, roda e ainda assim engana quem o usa. Descobrir como é parte do estudo.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [model/Conta.ts](exemplo/model/Conta.ts): a base, com o saldo encapsulado.
- [model/ContaCorrente.ts](exemplo/model/ContaCorrente.ts): tarifa mensal.
- [model/ContaPoupanca.ts](exemplo/model/ContaPoupanca.ts): rendimento.
- [model/Banco.ts](exemplo/model/Banco.ts): o fechamento do mês.
- [util/Teclado.ts](exemplo/util/Teclado.ts): leitura conferida, como no [módulo 09](../modulo-09-entrada-e-menus/).
- [app/Main.ts](exemplo/app/Main.ts): o menu.

```bash
npx tsc --noEmit
node modulo-17-estudo-de-caso-banco/exemplo/app/Main.ts
```

Roteiro de leitura, com o código aberto:

1. **`Conta`: o encapsulamento protegendo dinheiro.** `_saldo` é `private` e `sacar` só executa com valor positivo e saldo suficiente. Nenhum código de fora deixa o saldo negativo.
2. **As filhas: herança com propósito.** Elas não repetem nada de `Conta`. `renderJuros()` usa `saldo` e `depositar()`, respeitando a mãe em vez de mexer no campo.
3. **`Banco`: um ponto para discussão.** A cadeia de `instanceof` deveria incomodar você depois do [módulo 12](../modulo-12-sobrescrita-e-polimorfismo/). Se surgir uma `ContaSalario`, alguém precisa lembrar de alterar o `Banco`. Como o polimorfismo resolveria?
4. **O saque que mente.** Saque 500 de uma conta com 100 e leia a mensagem. Depois do [módulo 15](../modulo-15-excecoes/), você sabe qual é o problema e qual a ferramenta.

<details>
<summary>Pense antes de abrir a resposta do item 3</summary>

Um método comum, por exemplo `processarFimDeMes()` abstrato em `Conta`, que cada filha implementa do seu jeito. O `Banco` passa a chamar uma linha por conta. É o exercício 2.

</details>

Experimente: comente o ramo da poupança no `Banco`, feche o mês e veja o que deixa de acontecer, sem nenhum aviso. Desfaça em seguida.

## Exercícios

Primeiro mapear o sistema, depois transformar as críticas em trabalho. Crie as soluções em `minhas-solucoes/modulo-17/exNN/`.

1. [EXERCICIO-01-mapeando-o-sistema.md](exercicios/EXERCICIO-01-mapeando-o-sistema.md) (fixação): usar, ler e rastrear antes de mexer. Sem gabarito, de propósito.
2. [EXERCICIO-02-polimorfismo-no-banco.md](exercicios/EXERCICIO-02-polimorfismo-no-banco.md) (aplicação): eliminar os `instanceof`.
3. [EXERCICIO-03-excecoes-no-banco.md](exercicios/EXERCICIO-03-excecoes-no-banco.md) (desafio): acabar com as falhas silenciosas.

## Auto-avaliação

- [ ] Sei explicar o papel de cada arquivo sem olhar o código
- [ ] Sei apontar onde estão encapsulamento, herança e validação
- [ ] Entendi por que a cadeia de `instanceof` é um sinal de alerta
- [ ] Sei por que o `tsc` não acusa nenhum dos dois problemas

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| Alterar a classe mãe a cada caso novo | Prefira acrescentar filhas; a mãe deve ficar estável |
| Tornar `_saldo` `protected` para a filha mexer | Use `depositar` e `sacar`, que guardam a regra |
| Manter os `instanceof` "por garantia" | O objetivo é removê-los |
| Confiar que o `tsc` vai apontar quem não trata o erro | Não vai. Procure as referências de `sacar` |

---

Anterior: [Módulo 16 — Refatoração](../modulo-16-refatoracao/) | Próximo: [Módulo 18 — Projeto integrador](../modulo-18-projeto-integrador/)
