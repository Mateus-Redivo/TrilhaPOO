# Revisão 1 — A ficha do filme (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 30 min | classe, objeto, construtor, `this`, método com retorno |

## Objetivo

Escrever uma classe do zero e criar dois objetos independentes a partir dela.

## Requisitos

### Classe Filme (pacote `model`)

- Atributos: `titulo` (String), `duracaoMinutos` (int), `idadeMinima` (int).
- Construtor que recebe os três e usa `this`.
- `exibirFicha()`: imprime uma linha no formato do exemplo de saída.
- `podeAssistir(int idade)`: devolve `true` se a idade for maior ou igual à mínima. Não imprime nada.

### Classe TesteFilme (pacote `app`)

1. Crie o filme "O Farol" (105 min, 12 anos) e o filme "Noite Fria" (98 min, 16 anos).
2. Exiba as duas fichas.
3. Para uma pessoa de 14 anos, imprima o resultado de `podeAssistir` nos dois filmes.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/fundamentos/ex01/
  model/
    Filme.java
  app/
    TesteFilme.java
```

## Exemplo de saída

```text
O Farol (105 min, 12 anos)
Noite Fria (98 min, 16 anos)
14 anos em O Farol: true
14 anos em Noite Fria: false
```

## Critérios de aceitação

- [ ] `podeAssistir` devolve um `boolean` e não usa `System.out`
- [ ] Os dois objetos mostram dados diferentes
- [ ] Uma pessoa com exatamente a idade mínima pode assistir

## Dica

Quem imprime a resposta de `podeAssistir` é o `main`, não o método.

---

Gabarito: [ex01-ficha-do-filme](../../gabaritos/revisoes/fundamentos/ex01-ficha-do-filme/), depois de tentar, não antes.

Pré-requisito: [Módulo 02 — Classes e objetos](../../modulo-02-classes-e-objetos/).
