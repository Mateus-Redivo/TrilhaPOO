# Exercício 03 — Tanque de combustível (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h | invariante mantido por dois métodos diferentes, validação sem código auxiliar |

## Objetivo

Manter uma regra que precisa continuar verdadeira depois de QUALQUER sequência de chamadas, em QUALQUER ordem, sem criar uma classe ou arquivo de validações separado (isso vem no próximo módulo). A regra: o nível do tanque nunca pode ficar negativo nem passar da capacidade máxima.

## Requisitos

### Classe TanqueDeCombustivel (pasta `model/`)

Campos (todos `private`, com `_`):

- `_capacidadeMaxima` (`number`), definida uma única vez, no construtor
- `_nivelAtual` (`number`), começa em `0`

Construtor:

- Recebe `capacidadeMaxima`. Se vier `NaN`, infinita ou menor ou igual a `0`, use `50` como valor seguro em vez do inválido (e avise).

Métodos:

- `abastecer(litros: number)`: recusa se `litros` não for um número finito positivo. Recusa também se abastecer ultrapassaria a capacidade máxima (nesse caso, avise quanto excederia, e não abasteça nada, nem parcialmente). Senão, soma ao nível atual e confirma.
- `consumir(litros: number)`: recusa se `litros` não for um número finito positivo. Recusa também se consumir deixaria o nível negativo. Senão, subtrai do nível atual e confirma.
- `get nivelAtual()` e `get capacidadeMaxima()`: só getters, sem setters. O nível muda apenas por `abastecer` e `consumir`.
- `toString()`: mostra nível atual, capacidade máxima e o percentual cheio (`nivelAtual / capacidadeMaxima * 100`), tudo com 2 casas decimais (`toFixed(2)`).

### Programa TesteTanque (pasta `app/`)

Roteiro de ataque:

1. Crie um tanque com capacidade `40` e exiba.
2. Abasteça `30` litros (deve funcionar) e exiba.
3. Tente abastecer mais `20` litros (ultrapassaria a capacidade; deve recusar, e o nível deve continuar em `30`).
4. Consuma `10` litros (deve funcionar) e exiba.
5. Tente consumir `50` litros (deixaria negativo; deve recusar, e o nível deve continuar em `20`).
6. Tente `abastecer(-5)` e `consumir(0)` (ambos devem ser recusados por valor inválido).
7. Crie um segundo tanque com capacidade `-10` e confirme que ele nasce com `50` em vez do valor inválido.

## Estrutura de pastas

```text
minhas-solucoes/modulo-06/ex03/
  model/
    TanqueDeCombustivel.ts
  app/
    TesteTanque.ts
```

## Exemplo de saída

```text
Tanque [nivelAtual=0.00, capacidadeMaxima=40.00, percentualCheio=0.00%]

Abastecido com 30.00 litros.
Tanque [nivelAtual=30.00, capacidadeMaxima=40.00, percentualCheio=75.00%]

Erro: abastecer 20.00 litros excederia a capacidade em 10.00 litros.
Tanque [nivelAtual=30.00, capacidadeMaxima=40.00, percentualCheio=75.00%]

Consumidos 10.00 litros.
Tanque [nivelAtual=20.00, capacidadeMaxima=40.00, percentualCheio=50.00%]

Erro: consumir 50.00 litros deixaria o tanque negativo (nivel atual: 20.00).
Tanque [nivelAtual=20.00, capacidadeMaxima=40.00, percentualCheio=50.00%]

Erro: informe um numero positivo de litros para abastecer.
Erro: informe um numero positivo de litros para consumir.

Aviso: capacidade invalida (-10). Usando 50.00 litros.
Tanque [nivelAtual=0.00, capacidadeMaxima=50.00, percentualCheio=0.00%]
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O nível nunca fica negativo nem maior que a capacidade máxima, em nenhum dos 7 passos
- [ ] `abastecer` que ultrapassaria a capacidade não abastece NADA (não é permitido "abastecer só até encher")
- [ ] `consumir` que deixaria negativo não consome NADA (mesma regra, ao contrário)
- [ ] O tanque com capacidade inválida no construtor nasce com `50`, não com o valor negativo
- [ ] `tanque.nivelAtual = 40` fora da classe é recusado pelo `tsc` (teste, leia a mensagem e apague)
- [ ] Nenhuma classe ou arquivo de validações foi criado: as regras estão dentro dos próprios métodos de `TanqueDeCombustivel`

## Dica

Escreva as recusas primeiro, cada uma terminando em `return;`, e deixe a linha que altera o nível por último. Assim, só chega nela quem passou por todas as conferências.

## Para pensar (traga para a aula)

Repare que a regra "não pode abastecer além da capacidade" e a regra "não pode consumir além do que tem" são parecidas, mas moram em métodos diferentes, e cada uma faz sua própria conta. No próximo módulo você vai aprender a extrair regras assim para um lugar único, reaproveitável entre vários métodos e até vários objetos.

---

Gabarito: [gabaritos/modulo-06/ex03-tanque-de-combustivel/](../../gabaritos/modulo-06/ex03-tanque-de-combustivel/), depois de tentar, não antes.
