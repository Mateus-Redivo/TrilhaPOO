# Exercício 03 — Temperatura (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 40 min | getter que calcula em vez de só devolver, propriedade só de leitura |

## Objetivo

Até agora todo getter que você escreveu devolvia exatamente o valor guardado no atributo. Neste exercício, alguns getters vão CALCULAR o valor que devolvem, a partir de um único atributo guardado. Quem usa a classe escreve `t.fahrenheit` e nem percebe a diferença entre um campo guardado e um valor calculado. É uma ideia pequena com efeito grande.

## Requisitos

### Classe Temperatura (pasta `model/`)

Atributo (só um, guardado; tudo mais é calculado):

- `_celsius` (`number`), `private`

Construtor:

- Receba a temperatura em `celsius`.

Acessores:

- `get celsius()` e `set celsius(novoCelsius)`: o par comum, para ler e trocar o valor guardado (ainda sem validação, isso é assunto do próximo módulo).
- `get fahrenheit()`: **calcula e devolve** a conversão, `celsius * 9 / 5 + 32`. Não existe atributo `_fahrenheit` guardado em lugar nenhum, e **não existe `set fahrenheit`**.
- `get kelvin()`: **calcula e devolve** `celsius + 273.15`. Também não existe atributo guardado nem setter.

Método:

- `toString()`: mostra o valor nas três escalas, cada uma com 2 casas decimais (`toFixed(2)`). Use os próprios getters dentro do `toString`, não recalcule a fórmula de novo.

### Programa TesteTemperatura (pasta `app/`)

1. Crie uma `Temperatura` com `25` graus Celsius.
2. Imprima o objeto (via `toString`) e leia as três propriedades separadamente, mostrando os três valores.
3. Mude a temperatura para `0` com `t.celsius = 0`.
4. Imprima de novo e confirme que `fahrenheit` e `kelvin` mudaram junto, mesmo sem você ter "setado" Fahrenheit ou Kelvin em lugar nenhum.

## Estrutura de pastas

```text
minhas-solucoes/modulo-05/ex03/
  model/
    Temperatura.ts
  app/
    TesteTemperatura.ts
```

## Exemplo de saída

```text
Temperatura [celsius=25.00, fahrenheit=77.00, kelvin=298.15]
Celsius: 25.00
Fahrenheit: 77.00
Kelvin: 298.15

Apos t.celsius = 0:
Temperatura [celsius=0.00, fahrenheit=32.00, kelvin=273.15]
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A classe tem só UM atributo (`_celsius`); não existem atributos de Fahrenheit nem de Kelvin
- [ ] `fahrenheit` e `kelvin` calculam o valor toda vez que são lidos, a partir de `_celsius`
- [ ] Depois de `t.celsius = 0`, as três propriedades refletem o novo valor sem nenhuma outra chamada
- [ ] `t.fahrenheit = 100` é recusado pelo `tsc` (teste, leia a mensagem e apague a linha)
- [ ] `toString()` reaproveita os getters em vez de repetir as fórmulas

## Dica

Um getter que calcula é escrito como qualquer outro getter. A diferença está no `return`, que devolve uma conta feita a partir de `this._celsius`.

## Por que isso importa

Se Fahrenheit fosse um atributo guardado separadamente, o setter de Celsius precisaria lembrar de atualizá-lo também, e esquecer isso criaria um objeto com Celsius e Fahrenheit "fora de sincronia" (um bug bem sutil). Guardando só o dado essencial e calculando o resto sob demanda, essa categoria inteira de bug deixa de existir: não tem como Fahrenheit ficar desatualizado, porque ele nunca fica "atualizado" nem "desatualizado", é sempre recalculado na hora.

---

Gabarito: [gabaritos/modulo-05/ex03-temperatura/](../../gabaritos/modulo-05/ex03-temperatura/), depois de tentar, não antes.
