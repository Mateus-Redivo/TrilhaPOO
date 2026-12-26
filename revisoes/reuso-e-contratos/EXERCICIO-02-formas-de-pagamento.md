# Revisão 2 — Pagar e estornar (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h15 | interfaces, mais de uma interface, polimorfismo, `instanceof` |

## Objetivo

Tratar formas de pagamento sem parentesco por aquilo que sabem fazer.

## Requisitos

### Interfaces (pacote `model`)

- `Pagamento`: `boolean pagar(double valor)` e `String nome()`.
- `Estornavel`: `void estornar(double valor)`.

### Classes (pacote `model`)

- `Pix`: implementa as duas. Sempre aprova.
- `Cartao`: implementa as duas. Tem um `limite`; recusa o que passar dele, desconta do limite ao pagar e devolve ao estornar.
- `Dinheiro`: implementa só `Pagamento`. Sempre aprova.

### Classe TestePagamentos (pacote `app`)

1. Coloque um Pix, um cartão com limite 50 e um dinheiro em uma `List<Pagamento>`.
2. Cobre R$ 40 de cada um, imprimindo aprovado ou recusado.
3. Cobre mais R$ 40 do cartão.
4. Percorra a lista estornando R$ 40 só de quem é `Estornavel`.
5. Cobre R$ 40 do cartão outra vez.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/reuso-e-contratos/ex02/
  model/
    Pagamento.java
    Estornavel.java
    Pix.java
    Cartao.java
    Dinheiro.java
  app/
    TestePagamentos.java
```

## Exemplo de saída

```text
Pix: aprovado
Cartao: aprovado
Dinheiro: aprovado
Cartao: recusado
Pix devolvido: R$ 40.0
Cartao estornado: R$ 40.0
Cartao: aprovado
```

## Critérios de aceitação

- [ ] Nenhuma das três classes herda de outra
- [ ] `Dinheiro` não tem método `estornar`
- [ ] O estorno devolve o limite do cartão

## Dica

Só o laço do estorno precisa de `instanceof`, porque a lista é de `Pagamento` e nem todos sabem estornar.

---

Gabarito: [ex02-formas-de-pagamento](../../gabaritos/revisoes/reuso-e-contratos/ex02-formas-de-pagamento/), depois de tentar, não antes.

Pré-requisito: [Módulo 13 — Interfaces](../../modulo-13-interfaces/).
