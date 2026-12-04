# Exercício 03 — Desconto (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 45 min | limite da sobrecarga, método estático de fábrica, construtor `private` |

## Objetivo

Nos exercícios anteriores, as formas de criar o objeto diferiam pela QUANTIDADE de argumentos. Aqui os argumentos têm o MESMO tipo, mas significados diferentes: um desconto de `10` pode ser 10% ou 10 reais.

Em Java isso virava a armadilha clássica de `int` contra `double`. Em TypeScript a armadilha some por um motivo simples: `10` e `10.0` são o mesmo valor, ambos `number`. Não há como o `tsc` distinguir os dois, então a sobrecarga por tipo numérico **não existe**. A saída é dar **nome** a cada jeito de criar: o método estático de fábrica.

## Requisitos

### Tipo TipoDesconto (pasta `types/`)

Crie `types/TipoDesconto.ts` com uma união literal: `"percentual"` ou `"fixo"`.

### Classe Desconto (pasta `model/`)

Atributos:

- `tipo` (`TipoDesconto`)
- `valor` (`number`)
- `cumulativo` (`boolean`)

Construtor:

- **Privado** (`private constructor`), recebendo `tipo`, `valor` e `cumulativo`. Só as fábricas o chamam.

Fábricas (métodos `static`):

- `Desconto.percentual(percentual: number, cumulativo: boolean = false)`: cria um desconto do tipo `"percentual"`.
- `Desconto.fixo(valorFixo: number)`: cria um desconto do tipo `"fixo"`, sempre não cumulativo.

Métodos:

- `aplicarSobre(preco: number): number`: retorna o preço com desconto aplicado. Se `tipo` for `"percentual"`, o cálculo é `preco - (preco * valor / 100)`. Se for `"fixo"`, é `preco - valor`. O resultado nunca é menor que 0.
- `exibirDados(): void`: imprime tipo, valor e se é cumulativo.

### Programa TesteDesconto (pasta `app/`)

1. Crie `Desconto.percentual(10)` e anote num comentário por que `cumulativo` vale `false`.
2. Crie `Desconto.fixo(15)`.
3. Crie `Desconto.percentual(20, true)`.
4. Para cada um dos três, exiba os dados e aplique sobre um preço de `R$ 200,00`, mostrando o resultado.
5. Crie um desconto fixo de 500 e aplique sobre 200, para provar que o resultado não fica negativo.

## Estrutura de pastas

```text
minhas-solucoes/modulo-04/ex03/
  types/
    TipoDesconto.ts
  model/
    Desconto.ts
  app/
    TesteDesconto.ts
```

## Exemplo de saída

```text
Desconto [tipo=percentual, valor=10.00, cumulativo=false]
Preco com desconto: 180.00

Desconto [tipo=fixo, valor=15.00, cumulativo=false]
Preco com desconto: 185.00

Desconto [tipo=percentual, valor=20.00, cumulativo=true]
Preco com desconto: 160.00

Preco com desconto fixo de 500 sobre 200: 0.00
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O construtor é `private`: `new Desconto("fixo", 10)` fora da classe é recusado pelo `tsc` (teste, leia a mensagem e apague depois)
- [ ] `Desconto.percentual(10)` e `Desconto.fixo(15)` produzem tipos diferentes
- [ ] `Desconto.percentual(20, true)` produz um desconto cumulativo
- [ ] `aplicarSobre` nunca devolve um preço negativo
- [ ] A resposta da pergunta abaixo está num comentário no `TesteDesconto.ts`

## A pergunta que vale o exercício

Faça uma experiência numa cópia da classe: apague as fábricas e escreva duas assinaturas de sobrecarga, `constructor(percentual: number);` e `constructor(valorFixo: number);`, mais uma implementação com `(valor: number)`. Rode `npx tsc --noEmit`.

Responda num comentário:

1. O `tsc` reclamou? Por que a sobrecarga não ajuda neste caso?
2. Por que `Desconto.fixo(15)` resolve o que a sobrecarga não resolvia?
3. Se `new Desconto(15)` fosse permitido, quem lesse o código saberia se são 15% ou 15 reais?

## Dica

Escreva primeiro o construtor `private` e uma única fábrica, teste, e só então escreva a outra. Para o preço nunca ficar negativo, faça a conta primeiro e depois decida o que devolver.

---

Gabarito: [gabaritos/modulo-04/ex03-desconto/](../../gabaritos/modulo-04/ex03-desconto/), depois de tentar, não antes.
