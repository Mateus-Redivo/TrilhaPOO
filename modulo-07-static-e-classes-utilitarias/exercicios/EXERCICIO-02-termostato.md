# Exercício 02 — Termostato (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | classe utilitária, `static readonly`, invariante, validação que depende de outro atributo |

## Objetivo

Até agora cada regra olhava para **um** atributo de cada vez. Aqui a coisa muda de patamar: a mínima só é válida em relação à máxima, e a máxima só é válida em relação à mínima. Uma relação que precisa valer sempre se chama **invariante da classe**: a promessa que o objeto nunca quebra, nem no construtor, nem num setter, nem depois de mil chamadas em qualquer ordem.

## Requisitos

### Classe Validacoes (pasta `util/`)

Constantes (`static readonly`):

- `MINIMA_ABSOLUTA = -50` e `MAXIMA_ABSOLUTA = 60`

Métodos (todos `static`, sem guardar estado):

- `dentroDaFaixaAbsoluta(temperatura: number): boolean`: número inteiro entre os dois limites.
- `faixaValida(minima: number, maxima: number): boolean`: a mínima é **menor** que a máxima.
- `valorNaFaixa(valor: number, minima: number, maxima: number): boolean`: o valor está entre as duas.

### Classe Termostato (pasta `model/`)

Campos `private`: `_minima`, `_maxima` e `_atual`, todos `number`. Valores seguros de partida: 16, 28 e 22.

Os três invariantes que o objeto garante **o tempo todo**:

1. Mínima e máxima ficam entre os limites absolutos.
2. A mínima é sempre menor que a máxima.
3. A atual fica sempre entre a mínima e a máxima.

Construtor:

- Recebe mínima, máxima e atual, nesta ordem.
- Valida o **par** mínima e máxima junto. Se for recusado, avisa e mantém os valores de partida.
- Se a atual for recusada, avisa e usa o meio da faixa, arredondado com `Math.round`.

Acessores e métodos:

- Getters para os três.
- `set minima` e `set maxima`: recusam valor fora dos limites absolutos ou que invada o outro lado. Se a nova faixa deixar a atual de fora, ajuste a atual para a borda e avise.
- `aquecer(graus: number)` e `resfriar(graus: number)`: só aceitam inteiro positivo e recusam o que sairia da faixa.
- `estaConfortavel(): boolean`: a atual está entre 18 e 24 graus (duas constantes `private static readonly`).
- `toString()`.

> **A pergunta que vale o exercício:** `set minima` recebe um número só. Como ele decide, se a regra depende da máxima? Ele pergunta a `Validacoes` usando o valor novo **junto com** o que o objeto já tem: `Validacoes.faixaValida(novaMinima, this._maxima)`. Guardar o estado é trabalho do objeto. Conhecer a regra é trabalho da classe utilitária.

### Programa TesteTermostato (pasta `app/`)

1. Crie um termostato com 16, 28 e 22 e imprima.
2. Tente `minima = 30` (invadiria a máxima).
3. Tente `maxima = 10` (invadiria a mínima).
4. Tente `minima = -80` (fora do limite absoluto).
5. Aqueça 3 graus (funciona) e depois 50 (recusa).
6. Resfrie 20 graus de uma vez (recusa).
7. Tente `aquecer(-5)`: seria resfriar disfarçado.
8. Crie `new Termostato(40, 10, 100)` e imprima: ele nasce válido mesmo assim.
9. Imprima o objeto do passo 1 e confira os três invariantes.

## Estrutura de pastas

```text
minhas-solucoes/modulo-07/ex02/
  util/
    Validacoes.ts
  model/
    Termostato.ts
  app/
    TesteTermostato.ts
```

## Exemplo de saída

```text
Termostato [minima=16, maxima=28, atual=22, confortavel=true]
Erro: a temperatura minima deve ser menor que a maxima (28).
Erro: a temperatura maxima deve ser maior que a minima (16).
Erro: temperatura fora da faixa permitida (-50 a 60).
Aquecido para 25 graus.
Erro: aquecer 50 graus passaria da maxima (28).
Erro: resfriar 20 graus ficaria abaixo da minima (16).
Erro: informe um numero inteiro positivo de graus.
Erro: faixa invalida no construtor, usando 16 a 28.
Erro: temperatura atual fora da faixa, ajustada para 22.
Termostato [minima=16, maxima=28, atual=22, confortavel=true]
Termostato [minima=16, maxima=28, atual=25, confortavel=false]
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Nenhuma sequência de chamadas quebra os três invariantes
- [ ] Os números `-50` e `60` aparecem uma única vez no código
- [ ] `set minima` consulta a máxima atual, e `set maxima` consulta a mínima
- [ ] `aquecer(-5)` é recusado, e não tratado como resfriamento
- [ ] O construtor produz um objeto válido mesmo recebendo um trio impossível

## Dica

Escreva primeiro os três métodos de `Validacoes` e teste cada um sozinho. Depois o `Termostato` só precisa fazer as perguntas certas.

## Para pensar (traga para a aula)

O construtor recebeu dados impossíveis e entregou um objeto válido com valores que ninguém pediu. Isso é honesto? A alternativa seria **recusar a criação**, mas falta uma ferramenta que você ainda vai conhecer no [módulo 15](../../modulo-15-excecoes/).

---

Gabarito: [gabaritos/modulo-07/ex02-termostato/](../../gabaritos/modulo-07/ex02-termostato/), depois de tentar, não antes.
