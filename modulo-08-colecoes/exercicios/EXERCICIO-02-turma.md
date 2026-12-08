# Exercício 02 — Turma (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | `find`, `filter`, cálculo sobre a lista, `undefined` |

## Objetivo

Praticar três operações clássicas: buscar um item, calcular algo sobre todos e separar alguns numa lista nova.

## Requisitos

### Classe Aluno (pasta `model/`)

- Campos `readonly`: `nome` (`string`) e `notaFinal` (`number`).
- `foiAprovado()`: `true` se a nota for 6 ou mais.
- `toString()`: nome e nota com 1 casa decimal.

### Classe Turma (pasta `model/`)

Campo: `_alunos` (`Aluno[]`), começa vazio.

Métodos:

- `matricular(aluno: Aluno)`
- `calcularMedia(): number`: turma vazia devolve `0`.
- `listarAprovados(): Aluno[]`: uma lista **nova**.
- `buscarPorNome(nome: string): Aluno | undefined`

### Programa TesteTurma (pasta `app/`)

1. Matricule Ana (8.5), Bruno (5), Carla (9.2), Davi (4) e Elisa (6).
2. Mostre a média com 2 casas.
3. Liste os aprovados.
4. Busque "Carla" e depois "Fernanda", tratando o caso de não achar.

## Estrutura de pastas

```text
minhas-solucoes/modulo-08/ex02/
  model/
    Aluno.ts
    Turma.ts
  app/
    TesteTurma.ts
```

## Exemplo de saída

```text
Media da turma: 6.54

--- Aprovados ---
Ana, nota: 8.5
Carla, nota: 9.2
Elisa, nota: 6.0

--- Busca ---
Carla, nota: 9.2
Aluno nao encontrado.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `calcularMedia()` não devolve `NaN` numa turma vazia
- [ ] Alterar a lista de aprovados não altera a turma
- [ ] O caso "não encontrado" é tratado antes de usar o aluno

## Dica

`filter` e `find` recebem a mesma espécie de função. A diferença está no que devolvem: uma lista ou um item.

---

Gabarito: [gabaritos/modulo-08/ex02-turma/](../../gabaritos/modulo-08/ex02-turma/), depois de tentar, não antes.
