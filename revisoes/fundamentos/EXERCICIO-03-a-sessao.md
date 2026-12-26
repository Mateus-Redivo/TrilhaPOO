# Revisão 3 — A sessão (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h | objetos como atributos, um método que consulta outros objetos |

## Objetivo

Montar um objeto a partir de outros e deixar cada um responder pelo que sabe.

## Requisitos

Reaproveite a ideia de filme e de sala, escrevendo as duas classes de novo, do zero.

### Classes Filme e Sala (pacote `model`)

- `Filme`: `titulo`, `idadeMinima` e `podeAssistir(int idade)`.
- `Sala`: `capacidade`, `ocupados`, `lugaresLivres()` e `vender(int quantidade)`, que devolve `false` quando não cabe.

### Classe Sessao (pacote `model`)

- Atributos: `filme` (Filme), `sala` (Sala), `horario` (String).
- `vender(int idade, int quantidade)`: devolve uma `String` com `"Venda feita"`, `"Idade insuficiente"` ou `"Sala sem lugares"`. A idade é verificada primeiro, e uma venda recusada não ocupa lugar.
- `resumo()`: devolve título, horário e lugares livres, como no exemplo.

### Classe TesteSessao (pacote `app`)

1. Crie um filme de 14 anos, uma sala de 5 lugares e uma sessão às 19h.
2. Tente vender 2 lugares para uma pessoa de 12 anos, depois 4 para uma de 20, depois 2 para uma de 30.
3. Imprima cada resposta e o resumo no fim.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/fundamentos/ex03/
  model/
    Filme.java
    Sala.java
    Sessao.java
  app/
    TesteSessao.java
```

## Exemplo de saída

```text
Idade insuficiente
Venda feita
Sala sem lugares
Mar Aberto as 19h: 1 lugar(es) livre(s)
```

## Critérios de aceitação

- [ ] `Sessao` não compara idades nem faz conta de lugares: ela pergunta ao `Filme` e à `Sala`
- [ ] A venda recusada por idade não ocupa lugar
- [ ] Há um lugar livre no fim

## Dica

Se dentro de `Sessao` aparecer `sala.capacidade - sala.ocupados`, essa conta está no lugar errado.

---

Gabarito: [ex03-a-sessao](../../gabaritos/revisoes/fundamentos/ex03-a-sessao/), depois de tentar, não antes.

Pré-requisito: [Módulo 02 — Classes e objetos](../../modulo-02-classes-e-objetos/).
