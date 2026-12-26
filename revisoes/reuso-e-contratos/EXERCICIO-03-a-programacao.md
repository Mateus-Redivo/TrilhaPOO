# Revisão 3 — A programação do dia (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | classe abstrata com interface, `equals`, `ArrayList`, polimorfismo |

## Objetivo

Juntar herança, contrato e comparação em um sistema em que cada tipo de sessão tem a sua regra.

## Requisitos

### Interface Promocional (pacote `model`)

- `double aplicarDesconto(double preco)`.

### Classe abstrata Sessao (pacote `model`)

- Atributos privados: `filme` e `horario`.
- `abstract double preco()` e `abstract String tipo()`.
- `double precoNaQuarta()`: se a sessão for `Promocional`, devolve o preço com desconto; senão, o preço normal.
- `equals`/`hashCode` por filme e horário, valendo entre tipos diferentes: não existem duas sessões do mesmo filme no mesmo horário.

### Subclasses (pacote `model`)

- `Sessao2D`: preço 20, implementa `Promocional` com metade do preço.
- `Sessao3D`: preço 28, implementa `Promocional` tirando 8.
- `SessaoEstreia`: preço 40, sem promoção.

### Classe Programacao (pacote `model`)

- `adicionar(Sessao)`: recusa a repetida.
- `imprimir()`: uma linha por sessão, com o preço normal e o de quarta.

### Classe TesteProgramacao (pacote `app`)

Adicione uma sessão de cada tipo, tente adicionar uma 3D no mesmo filme e horário da 2D e imprima.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/reuso-e-contratos/ex03/
  model/
    Promocional.java
    Sessao.java
    Sessao2D.java
    Sessao3D.java
    SessaoEstreia.java
    Programacao.java
  app/
    TesteProgramacao.java
```

## Exemplo de saída

```text
Repetida entrou: false
15h O Farol (2D): R$ 20.0 | quarta R$ 10.0
18h Mar Aberto (3D): R$ 28.0 | quarta R$ 20.0
21h Noite Fria (estreia): R$ 40.0 | quarta R$ 40.0
```

## Critérios de aceitação

- [ ] A 3D repetida é recusada
- [ ] Nenhuma subclasse sobrescreve `precoNaQuarta`
- [ ] `Programacao` não sabe quais subclasses existem

## Dica

Aqui o `equals` usa `instanceof Sessao` em vez de `getClass()`, porque uma 2D e uma 3D no mesmo horário contam como repetidas.

---

Gabarito: [ex03-a-programacao](../../gabaritos/revisoes/reuso-e-contratos/ex03-a-programacao/), depois de tentar, não antes.

Pré-requisito: [Módulo 13 — Interfaces](../../modulo-13-interfaces/).
