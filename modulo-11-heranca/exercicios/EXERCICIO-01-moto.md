# Exercício 01 — Moto (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 30 min | `extends`, `super`, `override` |

## Objetivo

Criar mais uma filha para a hierarquia de veículos do exemplo.

## Requisitos

Copie [Veiculo.ts](../exemplo/model/Veiculo.ts) para a sua pasta de solução.

### Classe Moto (pasta `model/`)

- Estende `Veiculo`.
- `readonly cilindradas: number` e `readonly temBau: boolean`.
- Construtor que repassa o que é de `Veiculo` com `super(...)`.
- Sobrescreva `fazerBarulho()`.
- Sobrescreva `exibirInfo()`, chamando a versão da mãe e acrescentando os dados da moto.
- Método próprio `empinar()`: só funciona acima de 20 km/h, senão avisa.

### Programa TesteMoto (pasta `app/`)

1. Crie uma moto, exiba as informações e faça o barulho.
2. Tente empinar parada.
3. Acelere para 30 km/h e tente de novo.
4. Freie, usando o método herdado.

## Estrutura de pastas

```text
minhas-solucoes/modulo-11/ex01/
  model/
    Veiculo.ts
    Moto.ts
  app/
    TesteMoto.ts
```

## Exemplo de saída

```text
Marca: Honda
Modelo: CB 500
Ano: 2024
Velocidade: 0 km/h
Cilindradas: 500
Tem bau: Sim
Vrum vrum vrum!

Velocidade baixa demais para empinar: acelere acima de 20 km/h.

Acelerando... Velocidade atual: 30 km/h
A moto empinou! Segura firme!

Freando... Velocidade atual: 20 km/h
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `Moto` não redeclara nada que já existe em `Veiculo`
- [ ] As duas sobrescritas usam `override`
- [ ] `Veiculo.ts` não foi alterado

## Dica

Para consultar a velocidade, a classe mãe já oferece um `get`.

---

Gabarito: [gabaritos/modulo-11/ex01-moto/](../../gabaritos/modulo-11/ex01-moto/), depois de tentar, não antes.
