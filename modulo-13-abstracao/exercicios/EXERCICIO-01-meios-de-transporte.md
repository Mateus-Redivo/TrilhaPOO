# Exercício 01 — Meios de transporte (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 40 min | classe abstrata, método abstrato, método herdado |

## Objetivo

Escrever uma classe abstrata do zero, sem copiar o exemplo das formas.

## Requisitos

### Classe abstrata MeioDeTransporte (pasta `model/`)

- `readonly nome` e a velocidade média como `protected readonly`.
- Construtor recebendo os dois.
- `abstract tempoDeViagem(distancia: number): number`, em horas.
- `exibirInfo()`: nome e velocidade média.

### Classes Carro e Bicicleta (pasta `model/`)

- `Carro`: tempo é a distância dividida pela velocidade.
- `Bicicleta`: a mesma conta com 15% a mais por causa do descanso. O 15% é uma constante com nome.

### Programa TesteTransportes (pasta `app/`)

1. Crie um carro (60 km/h) e uma bicicleta (15 km/h).
2. Mostre o tempo de cada um para 60 km, com duas casas.
3. Percorra um `MeioDeTransporte[]` mostrando as informações e o tempo para 100 km.

## Estrutura de pastas

```text
minhas-solucoes/modulo-13/ex01/
  model/
    MeioDeTransporte.ts
    Carro.ts
    Bicicleta.ts
  app/
    TesteTransportes.ts
```

## Exemplo de saída

```text
Tempo de carro para 60 km: 1.00 h
Tempo de bicicleta para 60 km: 4.60 h

Carro popular (velocidade media: 60 km/h)
Tempo para 100 km: 1.67 h
Bicicleta urbana (velocidade media: 15 km/h)
Tempo para 100 km: 7.67 h
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `new MeioDeTransporte(...)` não compila (teste e apague)
- [ ] O laço usa só o tipo `MeioDeTransporte`

## Dica

`toFixed(2)` devolve o número como texto com duas casas.

---

Gabarito: [gabaritos/modulo-13/ex01-meios-de-transporte/](../../gabaritos/modulo-13/ex01-meios-de-transporte/), depois de tentar, não antes.
