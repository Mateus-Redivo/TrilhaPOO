# Exercício 03 — Semáforo (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 45 min | estado interno mais complexo, método que decide entre vários caminhos, tipo de valores permitidos |

## Objetivo

Modelar um objeto cujo estado muda de forma cíclica e depende do próprio estado anterior, não só de um valor recebido de fora. Aqui você aplica a receita **tipo primeiro**: antes da classe, você cria o tipo das cores permitidas. Ainda sem getters, sem setters, sem `toString()`.

## Requisitos

### Tipo CorSemaforo (pasta `types/`)

Crie `types/CorSemaforo.ts` com uma união literal que aceita só `"vermelho"`, `"verde"` e `"amarelo"` (como o `Situacao` do módulo 01). Importe-o na classe com `import type`.

### Classe Semaforo (pasta `model/`)

Atributos:

- `cruzamento` (`string`), ex.: "Rua A com Rua B"
- `corAtual` (`CorSemaforo`), inicia `"vermelho"`
- `totalDeCiclos` (`number`), inicia em `0`

Construtor:

- Receba só o `cruzamento`. As outras duas propriedades começam nos valores padrão acima.

Métodos:

- `avancar()`: muda a cor seguindo o ciclo `vermelho -> verde -> amarelo -> vermelho`. Toda vez que a cor volta para `"vermelho"` a partir de `"amarelo"`, incrementa `totalDeCiclos` em 1 (um ciclo completo aconteceu). Imprime a transição (de qual cor para qual cor).
- `forcarVermelho()`: usado para emergências. Muda direto para `"vermelho"`, **sem** contar como ciclo completo, mesmo se estava em `"amarelo"`. Imprime aviso de que foi uma parada forçada.
- `exibirEstado()`: imprime o cruzamento, a cor atual e o total de ciclos completos.

### Programa TesteSemaforo (pasta `app/`)

1. Crie um `Semaforo`.
2. Chame `avancar()` 5 vezes seguidas, exibindo o estado depois de cada chamada.
3. Depois das 5 chamadas, confira quantos ciclos completos aconteceram (deve ser 1, já que 5 avanços a partir do vermelho fazem: verde, amarelo, vermelho [1 ciclo], verde, amarelo).
4. Chame `forcarVermelho()` no meio de um ciclo (por exemplo, quando a cor estiver `"verde"`) e confirme que `totalDeCiclos` **não** aumentou por causa disso.
5. Exiba o estado final.

## Estrutura de pastas

```text
minhas-solucoes/modulo-03/ex03/
  types/
    CorSemaforo.ts
  model/
    Semaforo.ts
  app/
    TesteSemaforo.ts
```

## Exemplo de saída (trecho)

```text
Semaforo Rua A com Rua B: vermelho -> verde
Rua A com Rua B | cor: verde | ciclos completos: 0
Semaforo Rua A com Rua B: verde -> amarelo
Rua A com Rua B | cor: amarelo | ciclos completos: 0
Semaforo Rua A com Rua B: amarelo -> vermelho
Rua A com Rua B | cor: vermelho | ciclos completos: 1
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O tipo `CorSemaforo` está em `types/` e a classe o usa no atributo `corAtual`
- [ ] `avancar()` segue exatamente o ciclo vermelho → verde → amarelo → vermelho, nessa ordem, sempre
- [ ] `totalDeCiclos` só aumenta quando a transição é de `"amarelo"` para `"vermelho"` dentro de `avancar()`
- [ ] `forcarVermelho()` muda a cor mas nunca incrementa `totalDeCiclos`
- [ ] Nenhum getter, setter ou `toString()` foi usado

## Dica

Pense em `avancar()` como um `if/else if/else` que olha o valor ATUAL de `this.corAtual` para decidir qual é o próximo. Não existe fórmula matemática aqui, é decisão por comparação de texto: `if (this.corAtual === "vermelho") { ... }`. Para comparar valores em TypeScript, use sempre `===`.

Teste do tipo: tente escrever `this.corAtual = "azul";` e leia o que o `tsc` responde. Foi para isso que você criou o `CorSemaforo`.

---

Gabarito: [gabaritos/modulo-03/ex03-semaforo/](../../gabaritos/modulo-03/ex03-semaforo/), depois de tentar, não antes.
