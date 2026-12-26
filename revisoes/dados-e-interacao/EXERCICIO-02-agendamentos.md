# Revisão 2 — Os agendamentos (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | referências, `===`, método de comparação, `Set`, `find`, `splice` |

## Objetivo

Separar o que é o mesmo objeto do que representa o mesmo agendamento.

## Requisitos

### Classe Agendamento (pasta `model/`)

- `readonly escola`, `readonly dia`, `readonly turno` (`"manha"` ou `"tarde"`, tipo em `types/`).
- `mesmaVaga(outro): boolean`: mesmo dia e mesmo turno, seja qual for a escola.
- `toString()`.

### Classe Agenda (pasta `model/`)

- Lista privada de agendamentos.
- `agendar(a): boolean`: recusa vaga ocupada.
- `cancelar(a): boolean`: remove o agendamento da mesma vaga.
- `diasOcupados(): number`: quantos dias diferentes têm pelo menos um agendamento.
- `listar()`.

### Programa TesteAgenda (pasta `app/`)

1. Agende "Escola Sol" em 10/03 de manhã e "Escola Mar" em 10/03 à tarde.
2. Tente agendar "Escola Lua" em 10/03 de manhã e agende-a em 11/03 de manhã.
3. Crie um objeto **novo** igual ao primeiro e mostre o resultado de `===` e de `mesmaVaga`.
4. Cancele usando o objeto novo, imprima os dias ocupados e a lista.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/dados-e-interacao/ex02/
  types/
    Turno.ts
  model/
    Agendamento.ts
    Agenda.ts
  app/
    TesteAgenda.ts
```

## Exemplo de saída

```text
true
true
false
true
===: false | mesmaVaga: true
Cancelado: true
Dias ocupados: 2
10/03 tarde - Escola Mar
11/03 manha - Escola Lua
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Cancelar funciona com um objeto recém-criado
- [ ] Dois turnos do mesmo dia contam como um dia
- [ ] A comparação de vaga está escrita só em `Agendamento`

## Dica

Um `Set` de textos guarda cada dia uma vez só, e `size` diz quantos são.

---

Gabarito: [ex02-agendamentos](../../gabaritos/revisoes/dados-e-interacao/ex02-agendamentos/), depois de tentar, não antes.

Pré-requisito: [Módulo 10 — Igualdade de objetos](../../modulo-10-igualdade-de-objetos/).
