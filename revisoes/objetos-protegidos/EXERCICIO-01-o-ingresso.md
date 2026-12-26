# Revisão 1 — O ingresso (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 45 min | valor padrão, método estático de fábrica, `private`, `get`, `static readonly`, `toString()` |

## Objetivo

Criar ingressos de mais de um jeito e impedir que sejam alterados por fora.

## Requisitos

### Classe Ingresso (pasta `model/`)

- Campos privados: `_exposicao`, `_preco`, `_portador`.
- Constantes `private static readonly`: `PRECO_PADRAO = 20` e `SEM_PORTADOR = "ao portador"`.
- O construtor recebe a exposição, o preço (padrão `PRECO_PADRAO`) e o portador (padrão `SEM_PORTADOR`).
- Método estático de fábrica `cortesia(exposicao, portador)`, com preço zero.
- Só `get`, nenhum `set`.
- `toString()` no formato do exemplo.

### Programa TesteIngresso (pasta `app/`)

Crie um ingresso só com a exposição, um com preço, um completo e uma cortesia, e imprima os quatro.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/objetos-protegidos/ex01/
  model/
    Ingresso.ts
  app/
    TesteIngresso.ts
```

## Exemplo de saída

```text
Aguas | ao portador | R$ 20.00
Retratos | ao portador | R$ 32.00
Retratos | Bia | R$ 16.00
Aguas | Caio | R$ 0.00
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `ingresso.preco = 0` no `app/` é recusado pelo `tsc`
- [ ] Os valores padrão vêm das constantes
- [ ] A cortesia é criada pelo método estático

## Dica

O `toString()` é chamado sozinho quando o objeto entra em um template: `` `${ingresso}` ``.

---

Gabarito: [ex01-o-ingresso](../../gabaritos/revisoes/objetos-protegidos/ex01-o-ingresso/), depois de tentar, não antes.

Pré-requisito: [Módulo 07 — static e classes utilitárias](../../modulo-07-static-e-classes-utilitarias/).
