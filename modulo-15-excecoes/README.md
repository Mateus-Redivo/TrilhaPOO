# Módulo 15 — Exceções

O que uma conta deve fazer quando alguém tenta sacar mais do que o saldo? Até agora os objetos avisavam no console e seguiam em frente, e quem chamou ficava sem saber que a operação falhou. Aqui eles passam a **interromper e avisar quem pediu**.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Lançar um erro com `throw`
- [ ] Tratar com `try`, `catch` e `finally`
- [ ] Criar erros próprios estendendo `Error`, com dados do seu domínio
- [ ] Estreitar o `unknown` que o `catch` recebe
- [ ] Escolher entre lançar um erro e devolver um resultado

## Pré-requisitos

[Módulo 14](../modulo-14-interfaces/) concluído. Os erros próprios usam herança, e o menu usa o `await` do [módulo 09](../modulo-09-entrada-e-menus/).

## Conceito

### O problema do aviso que ninguém lê

```ts
sacar(valor: number): void {
    if (valor > this._saldo) {
        console.log("Saldo insuficiente");
        return;
    }
    this._saldo -= valor;
}
```

O caixa eletrônico chamaria `sacar` e mostraria "retire suas notas" logo depois. O `console.log` fala com quem olha a tela, não com o código que chamou. `throw` fala com o código:

```ts
if (valor > this._saldo) {
    throw new SaldoInsuficienteError(this._saldo, valor);
}
```

A execução do método para ali. A partir deste módulo é assim que os métodos e `set` recusam um valor inválido.

### try, catch e finally

```mermaid
flowchart TD
    A["try: conta.sacar(500)"] --> B{"Houve throw?"}
    B -->|"nao"| C["O resto do try executa"]
    B -->|"sim"| D["Salta para o catch"]
    C --> E["finally sempre executa"]
    D --> E
```

- `try`: o código que pode falhar.
- `catch`: o plano para a falha.
- `finally`: o que precisa acontecer com ou sem falha.

Se ninguém capturar, o erro sobe por quem chamou até derrubar o programa, mostrando a mensagem e a pilha de chamadas. Dentro de uma função `async`, o mesmo `try` captura os erros de um `await`.

### Um erro é um objeto

```ts
export class SaldoInsuficienteError extends Error {
    override readonly name = "SaldoInsuficienteError";
    readonly saldo: number;
    readonly valor: number;

    constructor(saldo: number, valor: number) {
        super("Saldo insuficiente");
        this.saldo = saldo;
        this.valor = valor;
    }
}
```

O nome já diz o que houve, e os campos permitem que o `catch` reaja ("faltaram R$ 400,00"). Os erros próprios moram na pasta `exception/`.

Sempre lance objetos de `Error` ou das filhas. `throw "deu ruim"` é aceito, mas perde a pilha de chamadas e o `instanceof`.

### O catch recebe unknown

Qualquer coisa pode ser lançada, então o `tsc` não deixa usar o erro sem conferir:

```ts
} catch (erro) {
    if (erro instanceof SaldoInsuficienteError) {
        console.log(erro.saldo);
    } else {
        throw erro;   // Não sei tratar: repasso
    }
}
```

Quando o erro não interessa, dá para omitir a variável: `catch { }`. Use com cuidado.

> **Cheiro de código:** `catch` vazio, ou que só imprime e continua para qualquer erro. Um defeito do programa vira um comportamento misterioso. Trate o que você sabe tratar e repasse o resto.

> **Novidade do JavaScript 2022:** ao traduzir um erro, guarde o original em `cause`:
>
> ```ts
> throw new Error("Nao foi possivel carregar a conta", { cause: erro });
> ```

### O TypeScript não obriga ninguém a tratar

Não existe na assinatura de um método a lista do que ele pode lançar, e o `tsc` não reclama de uma chamada sem `try`. Quem usa precisa saber pela documentação. Quando a falha é **esperada** e quem chama tem de decidir o que fazer, devolver um resultado faz o `tsc` cobrar:

```ts
type Resultado = { ok: true; saldo: number } | { ok: false; motivo: string };
```

Quem recebe só alcança o `saldo` depois de testar o `ok`.

| Situação | Prefira |
| --- | --- |
| Argumento inválido, regra quebrada, defeito | `throw` |
| Falha rotineira que quem chama precisa tratar | Resultado com união |
| Não achou o que procurava | `undefined`, como no `find` |

Exceção não serve para o fluxo normal, como sair de um laço.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [exception/SaldoInsuficienteError.ts](exemplo/exception/SaldoInsuficienteError.ts) e [exception/ValorInvalidoError.ts](exemplo/exception/ValorInvalidoError.ts): os erros.
- [model/ContaSimples.ts](exemplo/model/ContaSimples.ts): a conta que lança.
- [app/TesteExcecoes.ts](exemplo/app/TesteExcecoes.ts): quatro cenários e um erro com causa.

```bash
npx tsc --noEmit
node modulo-15-excecoes/exemplo/app/TesteExcecoes.ts
```

Roteiro de leitura:

1. Em `ContaSimples.ts`, ache cada `throw`. Repare que o construtor reaproveita `depositar`.
2. Na função `tentar`, siga o caminho de cada cenário.
3. Explique por que o saldo não muda quando há erro.
4. Experimente: chame `conta.sacar(500)` fora de qualquer `try` e leia o que o Node mostra.

### Experimente quebrar

| Sabotagem | O que acontece |
| --- | --- |
| Usar `erro.message` sem conferir o tipo | `TS18046: 'erro' is of type 'unknown'.` |
| Criar o erro sem os dois números | `TS2554: Expected 2 arguments, but got 1.` |
| Escrever o `constructor` do erro sem `super(...)` | `TS2377: Constructors for derived classes must contain a 'super' call.` |
| Ler `resultado.saldo` sem testar o `ok` | `TS2339: Property 'saldo' does not exist on type 'Resultado'.` |

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-15/exNN/`.

1. [EXERCICIO-01-calculadora-de-desconto.md](exercicios/EXERCICIO-01-calculadora-de-desconto.md) (fixação): um erro próprio e um `finally`.
2. [EXERCICIO-02-caixa-eletronico.md](exercicios/EXERCICIO-02-caixa-eletronico.md) (aplicação): um menu que nenhuma entrada derruba.
3. [EXERCICIO-03-estacionamento-com-excecoes.md](exercicios/EXERCICIO-03-estacionamento-com-excecoes.md) (desafio): erros com dados e decisão de onde tratar.

## Auto-avaliação

- [ ] Sei prever a ordem de execução de `try`, `catch` e `finally`
- [ ] Criei um erro próprio com campos
- [ ] Sei por que o `catch` recebe `unknown`
- [ ] Sei quando repassar um erro com `throw erro`

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| `'erro' is of type 'unknown'` | Usou o erro sem conferir. Teste com `instanceof` |
| `catch` que engole tudo | Defeitos ficam escondidos. Repasse o que não souber tratar |
| `throw "mensagem"` | Perde a pilha e o `instanceof`. Lance um `Error` |
| Conferir só `valor <= 0` | `NaN` passa. Use `Number.isFinite` |
| Alterar o estado antes de conferir | O erro deixa o objeto pela metade. Confira tudo primeiro |

---

Anterior: [Módulo 14 — Interfaces](../modulo-14-interfaces/) | Próximo: [Módulo 16 — Refatoração](../modulo-16-refatoracao/)
