# Revisão 2 — O mapa de poltronas (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | `equals` com dois campos, `contains`, `remove` |

## Objetivo

Controlar quais poltronas de uma sessão estão reservadas, comparando poltronas pelo conteúdo.

## Requisitos

### Classe Poltrona (pacote `model`)

- Atributos privados: `fileira` (String) e `numero` (int).
- `equals` e `hashCode` usando os dois.
- `toString()` devolve a fileira seguida do número, como `B4`.

### Classe Reserva (pacote `model`)

- Atributos privados: `poltrona` e `nome` de quem reservou, com getters.
- `equals` e `hashCode` **só pela poltrona**: duas reservas da mesma poltrona são a mesma vaga.

### Classe Mapa (pacote `model`)

- Lista de reservas.
- `reservar(Reserva)`: `false` se a poltrona já está reservada.
- `liberar(Poltrona)`: remove a reserva daquela poltrona e devolve `true`; `false` se não havia.
- `listar()`: imprime uma linha por reserva.

### Classe TesteMapa (pacote `app`)

1. Reserve `B4` para Ana e `B5` para Caio.
2. Tente reservar `B4` para Duda.
3. Libere `B4` criando um objeto `Poltrona` novo, e tente liberar `C1`.
4. Reserve `B4` para Duda e liste.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/dados-e-interacao/ex02/
  model/
    Poltrona.java
    Reserva.java
    Mapa.java
  app/
    TesteMapa.java
```

## Exemplo de saída

```text
true
true
false
true
false
true
B5 - Caio
B4 - Duda
```

## Critérios de aceitação

- [ ] A mesma poltrona não é reservada duas vezes
- [ ] Liberar funciona com um objeto `Poltrona` recém-criado
- [ ] Nenhum `==` entre objetos fora do próprio `equals`

## Dica

Para liberar, percorra a lista comparando a poltrona de cada reserva com `equals`. Achou, remova e saia do método na mesma hora.

---

Gabarito: [ex02-mapa-de-poltronas](../../gabaritos/revisoes/dados-e-interacao/ex02-mapa-de-poltronas/), depois de tentar, não antes.

Pré-requisito: [Módulo 09 — Igualdade de objetos](../../modulo-09-igualdade-de-objetos/).
