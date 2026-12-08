# Exercício 03 — Eletrodomésticos (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h | três níveis de herança, `super` em cadeia, tipo literal |

## Objetivo

Construir três níveis de herança e ver `super.exibirInfo()` disparar uma cadeia: a filha chama a mãe, que chama a avó.

## Requisitos

### Classe Eletrodomestico (pasta `model/`)

- `readonly marca: string` e `readonly voltagem: 110 | 220`.
- Estado ligado privado, começando desligado.
- `ligar()`, `desligar()` e `exibirInfo()`.

### Classe AparelhoCozinha (estende Eletrodomestico)

- `readonly potencia: number`.
- `exibirInfo()` acrescenta a potência.

### Classe Geladeira (estende AparelhoCozinha)

- Temperatura começando em 4 graus.
- **Sem construtor próprio.**
- `resfriar(graus)`: recusa se a temperatura fosse passar de -5.
- `exibirInfo()` acrescenta a temperatura.

### Classe Microondas (estende AparelhoCozinha)

- `readonly tempoMaximo: number`.
- `aquecer(minutos)`: recusa acima do máximo.
- `exibirInfo()` acrescenta o tempo máximo.

### Programa TesteEletrodomesticos (pasta `app/`)

1. Crie e ligue uma geladeira (Brastemp, 220, 150) e um micro-ondas (Electrolux, 110, 1200, 10).
2. Exiba as informações dos dois.
3. Resfrie a geladeira em 3 graus e depois em 15.
4. Aqueça por 5 e por 20 minutos.

## Estrutura de pastas

```text
minhas-solucoes/modulo-11/ex03/
  model/
    Eletrodomestico.ts
    AparelhoCozinha.ts
    Geladeira.ts
    Microondas.ts
  app/
    TesteEletrodomesticos.ts
```

## Exemplo de saída

```text
Brastemp ligado.
Electrolux ligado.

--- Geladeira ---
Marca: Brastemp | Voltagem: 220V | Ligado: sim
Potencia: 150W
Temperatura atual: 4 graus

--- Microondas ---
Marca: Electrolux | Voltagem: 110V | Ligado: sim
Potencia: 1200W
Tempo maximo: 10 minutos

Geladeira resfriada para 1 graus.
Erro: nao e possivel resfriar abaixo de -5 graus.

Aquecendo por 5 minutos.
Erro: o maximo permitido e 10 minutos.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] As informações saem na ordem avó, mãe, filha
- [ ] `new Geladeira("X", 127, 100)` não compila
- [ ] `Geladeira` não declara `constructor`

## Dica

Cada `exibirInfo` começa chamando `super.exibirInfo()`, e a cadeia se resolve sozinha.

---

Gabarito: [gabaritos/modulo-11/ex03-eletrodomesticos/](../../gabaritos/modulo-11/ex03-eletrodomesticos/), depois de tentar, não antes.
