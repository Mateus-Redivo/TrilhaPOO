# Revisão 2 — O que cada espaço faz (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h15 | `interface`, mais de uma interface, `implements`, união discriminada |

## Objetivo

Tratar espaços sem parentesco pelo que sabem fazer e descrever eventos que têm formatos diferentes.

## Requisitos

### Interfaces (pasta `types/`)

- `Reservavel`: `readonly nome` e `reservar(grupo: string): boolean`.
- `Climatizado`: `ajustar(graus: number): void`.
- `Evento`: união discriminada pelo campo `tipo`: `"reserva"` (com `grupo`), `"ajuste"` (com `graus`).

### Classes (pasta `model/`)

- `Auditorio`: `Reservavel` e `Climatizado`. Aceita uma reserva só.
- `Jardim`: `Reservavel`. Aceita qualquer quantidade de reservas.
- `ReservaTecnica`: `Climatizado`. Não é reservável.

### Programa TesteEspacos (pasta `app/`)

1. Guarde os eventos: reserva do grupo "Sol", ajuste para 21, reserva do grupo "Mar".
2. Aplique cada evento à lista certa: reservas aos `Reservavel[]`, ajustes aos `Climatizado[]`.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/reuso-e-contratos/ex02/
  types/
    Reservavel.ts
    Climatizado.ts
    Evento.ts
  model/
    Auditorio.ts
    Jardim.ts
    ReservaTecnica.ts
  app/
    TesteEspacos.ts
```

## Exemplo de saída

```text
Auditorio para Sol: reservado
Jardim para Sol: reservado
Auditorio ajustado para 21 graus
Reserva tecnica ajustada para 21 graus
Auditorio para Mar: ocupado
Jardim para Mar: reservado
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Nenhuma classe herda de outra
- [ ] O auditório aparece nas duas listas
- [ ] O `switch` sobre `evento.tipo` dá acesso a `grupo` só no caso `reserva`

## Dica

Dentro de cada `case`, o `tsc` já sabe qual dos formatos da união está em jogo.

---

Gabarito: [ex02-o-que-cada-espaco-faz](../../gabaritos/revisoes/reuso-e-contratos/ex02-o-que-cada-espaco-faz/), depois de tentar, não antes.

Pré-requisito: [Módulo 14 — Interfaces](../../modulo-14-interfaces/).
