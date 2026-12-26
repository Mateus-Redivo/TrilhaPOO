# Revisão 1 — O catálogo (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 50 min | `ArrayList`, `equals`/`hashCode`, `contains`, filtro para uma nova lista |

## Objetivo

Guardar filmes em uma lista que sabe reconhecer um repetido.

## Requisitos

### Classe Filme (pacote `model`)

- Atributos privados: `codigo`, `titulo`, `duracao`.
- `equals` e `hashCode` pelo `codigo` apenas.
- `toString()` no formato do exemplo.

### Classe Catalogo (pacote `model`)

- Atributo privado: a lista de filmes.
- `adicionar(Filme filme)`: devolve `false` se o filme já está na lista.
- `buscar(String codigo)`: devolve o filme ou `null`.
- `maisCurtosQue(int minutos)`: devolve uma **nova** lista.
- `quantidade()`.

### Classe TesteCatalogo (pacote `app`)

1. Adicione `F1` "O Farol" (105), `F2` "Noite Fria" (98) e `F3` "Mar Aberto" (132).
2. Tente adicionar outro filme de código `F1`, com título diferente.
3. Imprima os filmes com menos de 110 minutos.
4. Busque `F3` e `F9`, tratando o `null`.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/dados-e-interacao/ex01/
  model/
    Filme.java
    Catalogo.java
  app/
    TesteCatalogo.java
```

## Exemplo de saída

```text
Repetido entrou: false | total: 3

Menos de 110 minutos:
F1 - O Farol (105 min)
F2 - Noite Fria (98 min)

F3 - Mar Aberto (132 min)
Filme nao encontrado.
```

## Critérios de aceitação

- [ ] `adicionar` usa `contains`, sem comparar códigos na mão
- [ ] O repetido é recusado mesmo com título diferente
- [ ] Mexer na lista devolvida por `maisCurtosQue` não muda o catálogo
- [ ] Buscar um código inexistente não quebra o programa

## Dica

`contains` usa o `equals` da classe. Sem ele, o filme repetido entra.

---

Gabarito: [ex01-o-catalogo](../../gabaritos/revisoes/dados-e-interacao/ex01-o-catalogo/), depois de tentar, não antes.

Pré-requisito: [Módulo 09 — Igualdade de objetos](../../modulo-09-igualdade-de-objetos/).
