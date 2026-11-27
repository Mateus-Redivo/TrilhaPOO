# Exercício 01 — Retângulo com assinaturas de sobrecarga (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 30 min | assinaturas de sobrecarga, implementação única, parâmetro opcional |

## Objetivo

Praticar as assinaturas de sobrecarga escrevendo uma classe com 3 jeitos de ser criada, sem copiar do exemplo.

## Requisitos

### Classe Retangulo (pasta `model/`)

Atributos:

- `largura` (`number`)
- `altura` (`number`)

Formas de criar, escritas como **três assinaturas de sobrecarga** seguidas de **uma única implementação**:

- `constructor(largura: number, altura: number)`: recebe os dois lados.
- `constructor(lado: number)`: recebe um valor só e usa o MESMO valor para largura e altura (cria um quadrado).
- `constructor()`: sem parâmetros, largura e altura valem `1`.

Métodos:

- `calcularArea(): number`: retorna `largura * altura`
- `calcularPerimetro(): number`: retorna `2 * (largura + altura)`
- `exibirDados(): void`: imprime largura, altura, área e perímetro numa linha

### Programa TesteRetangulo (pasta `app/`)

1. Crie um retângulo com `new Retangulo(4, 2)` e exiba os dados.
2. Crie um "quadrado" com `new Retangulo(5)` e exiba os dados.
3. Crie um retângulo com `new Retangulo()` e exiba os dados.
4. Antes de rodar, escreva num comentário, ao lado de cada `new`, qual das 3 assinaturas está sendo usada e por quê.

## Estrutura de pastas

```text
minhas-solucoes/modulo-04/ex01/
  model/
    Retangulo.ts
  app/
    TesteRetangulo.ts
```

## Exemplo de saída

```text
Retangulo [largura=4.0, altura=2.0, area=8.0, perimetro=12.0]
Retangulo [largura=5.0, altura=5.0, area=25.0, perimetro=20.0]
Retangulo [largura=1.0, altura=1.0, area=1.0, perimetro=4.0]
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A classe tem as 3 assinaturas e uma única implementação com corpo
- [ ] `new Retangulo(5)` produz um quadrado 5x5, não um retângulo com altura `undefined`
- [ ] `new Retangulo(1, 2, 3)` é recusado pelo `tsc` (teste e apague depois)
- [ ] Cada `new` no teste tem um comentário dizendo qual assinatura foi usada e por quê
- [ ] Os números saem com uma casa decimal (`toFixed(1)`)

## Dica

A implementação precisa aceitar as três formas, então seus parâmetros têm que ser opcionais. Para o quadrado, lembre do `??`: se a altura não veio, use o primeiro valor.

Depois de passar, reescreva a classe **sem** assinaturas de sobrecarga, só com valores padrão: `constructor(largura: number = 1, altura: number = largura)`. O padrão pode usar o parâmetro anterior! Os mesmos três `new` continuam funcionando. Pense: quando a sobrecarga ainda faria sentido?

---

Gabarito: [gabaritos/modulo-04/ex01-retangulo/](../../gabaritos/modulo-04/ex01-retangulo/), depois de tentar, não antes.
