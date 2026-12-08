# Exercício 01 — Calculadora de desconto (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 40 min | `throw`, `try`, `catch`, `finally`, erro próprio |

## Objetivo

Criar e lançar um erro próprio num cenário pequeno: uma regra, um `throw`.

## Requisitos

### Classe PercentualInvalidoError (pasta `exception/`)

- Estende `Error`, com `name` próprio.
- Recebe o percentual e monta a mensagem.

### Classe CalculadoraDeDesconto (pasta `model/`)

- `static aplicar(valor: number, percentual: number): number`.
- Lança o erro se o percentual não for um número entre 0 e 100.

### Programa TesteCalculadora (pasta `app/`)

1. Aplique 10% e depois 150% sobre 200, num laço.
2. Trate só `PercentualInvalidoError`; repasse o resto.
3. Nos dois casos imprima `Calculo finalizado.` num `finally`.

## Estrutura de pastas

```text
minhas-solucoes/modulo-15/ex01/
  exception/
    PercentualInvalidoError.ts
  model/
    CalculadoraDeDesconto.ts
  app/
    TesteCalculadora.ts
```

## Exemplo de saída

```text
Resultado: R$ 180.00
Calculo finalizado.
Erro: Percentual invalido: 150. Deve estar entre 0 e 100.
Calculo finalizado.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A mensagem exibida vem de `erro.message`
- [ ] `NaN` também é recusado
- [ ] A calculadora não imprime nada

## Dica

A mensagem é o argumento do `super(...)`.

---

Gabarito: [gabaritos/modulo-15/ex01-calculadora-de-desconto/](../../gabaritos/modulo-15/ex01-calculadora-de-desconto/), depois de tentar, não antes.
