# Exercício 03 — Lista de presença (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h | `Map` por identidade, remoção de duplicatas, método `static` |

## Objetivo

Impedir um registro duplicado no momento em que acontece e limpar duplicatas de uma lista que já existe.

## Requisitos

### Classe Aluno (pasta `model/`)

- `readonly matricula` e `readonly nome`.
- `toString()`.

### Classe ListaDePresenca (pasta `model/`)

- Um `Map<string, Aluno>` com a matrícula como chave.
- `registrar(aluno: Aluno)`: avisa se a matrícula já registrou, senão guarda e confirma.
- `static removerDuplicatas(alunos: readonly Aluno[]): Aluno[]`: devolve uma lista nova, mantendo a **primeira** ocorrência de cada matrícula.

### Programa TesteListaDePresenca (pasta `app/`)

1. Registre Ana (001), Bruno (002) e Carla (003).
2. Registre um objeto **novo** de matrícula 001.
3. Monte uma lista com cinco objetos, repetindo duas matrículas, e limpe com `removerDuplicatas`.

## Estrutura de pastas

```text
minhas-solucoes/modulo-10/ex03/
  model/
    Aluno.ts
    ListaDePresenca.ts
  app/
    TesteListaDePresenca.ts
```

## Exemplo de saída

```text
Presenca registrada: Ana (matricula 001)
Presenca registrada: Bruno (matricula 002)
Presenca registrada: Carla (matricula 003)
Aluno com matricula 001 ja registrou presenca.

--- Sem duplicatas (5 para 3) ---
Ana (matricula 001)
Bruno (matricula 002)
Carla (matricula 003)
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O registro repetido é recusado mesmo sendo outro objeto
- [ ] A lista recebida por `removerDuplicatas` não é alterada
- [ ] A ordem de chegada é mantida

## Dica

Um `Map` se lembra da ordem em que as chaves entraram.

---

Gabarito: [gabaritos/modulo-10/ex03-lista-de-presenca/](../../gabaritos/modulo-10/ex03-lista-de-presenca/), depois de tentar, não antes.
