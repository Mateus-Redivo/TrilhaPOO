# Revisão 2 — Os lugares da sala (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 40 min | estado do objeto, métodos que alteram atributos, objetos independentes |

## Objetivo

Fazer um objeto guardar um estado que muda, e que só muda quando o pedido faz sentido.

## Requisitos

### Classe Sala (pacote `model`)

- Atributos: `numero`, `capacidade`, `ocupados` (todos `int`). A sala nasce com zero ocupados.
- `lugaresLivres()`: capacidade menos ocupados.
- `vender(int quantidade)`: soma aos ocupados e devolve `true`. Quantidade menor ou igual a zero, ou maior que os lugares livres, devolve `false` sem mudar nada.
- `cancelar(int quantidade)`: o caminho inverso, com a mesma ideia: não dá para cancelar mais do que foi vendido.

### Classe TesteSala (pacote `app`)

1. Crie a sala 1 (40 lugares) e a sala 2 (8 lugares).
2. Venda 35 lugares na sala 1 e tente vender mais 10.
3. Venda 3 na sala 2.
4. Cancele 5 na sala 1 e tente cancelar 4 na sala 2.
5. Depois de cada passo, imprima o resultado; no fim, os lugares livres de cada sala.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/fundamentos/ex02/
  model/
    Sala.java
  app/
    TesteSala.java
```

## Exemplo de saída

```text
Sala 1, vender 35: true
Sala 1, vender 10: false
Sala 2, vender 3: true
Sala 1, cancelar 5: true
Sala 2, cancelar 4: false
Livres na sala 1: 10
Livres na sala 2: 5
```

## Critérios de aceitação

- [ ] A sala nunca fica com ocupados negativos nem acima da capacidade
- [ ] Um pedido recusado não muda o estado
- [ ] Vender na sala 1 não altera a sala 2

## Dica

Verifique a condição de recusa primeiro e saia com `return false`. O que sobrar é o caso que deu certo.

---

Gabarito: [ex02-lugares-da-sala](../../gabaritos/revisoes/fundamentos/ex02-lugares-da-sala/), depois de tentar, não antes.

Pré-requisito: [Módulo 02 — Classes e objetos](../../modulo-02-classes-e-objetos/).
