# Exercício 01 — Ficha de aluno (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 45 min | `readline`, `await`, validação com repetição |

## Objetivo

Um programa de passagem única: pergunta, lê, confere e confirma. Ainda sem menu.

## Requisitos

### Classe Teclado (pasta `util/`)

Recebe a interface do `readline` no construtor.

- `async lerTexto(pergunta: string): Promise<string>`: repete enquanto vier vazio.
- `async lerInteiro(pergunta: string, minimo: number, maximo: number): Promise<number>`: repete até receber um inteiro na faixa.

### Programa FichaDeAluno (pasta `app/`)

1. Peça o nome.
2. Peça a idade, de 5 a 100.
3. Peça o plano: `1` Básico ou `2` Premium.
4. Imprima a ficha, com o nome do plano.

## Estrutura de pastas

```text
minhas-solucoes/modulo-09/ex01/
  util/
    Teclado.ts
  app/
    FichaDeAluno.ts
```

## Exemplo de saída

```text
Nome do aluno: 
Erro: o campo nao pode ficar vazio.
Nome do aluno: Marina Costa
Idade: abc
Erro: digite um numero inteiro de 5 a 100.
Idade: 200
Erro: digite um numero inteiro de 5 a 100.
Idade: 22
Plano (1-Basico, 2-Premium): 3
Erro: digite um numero inteiro de 1 a 2.
Plano (1-Basico, 2-Premium): 2

=== FICHA DO ALUNO ===
Nome: Marina Costa
Idade: 22
Plano: Premium
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Nome vazio, idade fora da faixa e plano diferente de 1 e 2 são recusados
- [ ] Texto onde se espera número não derruba o programa
- [ ] O programa termina sozinho depois da ficha

## Dica

Escreva `lerTexto` primeiro e teste. `lerInteiro` tem o mesmo laço, com a conversão e a conferência no meio.

---

Gabarito: [gabaritos/modulo-09/ex01-ficha-de-aluno/](../../gabaritos/modulo-09/ex01-ficha-de-aluno/), depois de tentar, não antes.
