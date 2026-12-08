# Exercício 03 — Lista de tarefas (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | atualizar um objeto existente, filtro, menu |

## Objetivo

O exercício anterior criava, listava e removia. Aqui entra **atualizar** um item que já existe, sem recriá-lo.

## Requisitos

### Classe Tarefa (pasta `model/`)

- `readonly descricao` e `readonly prioridade` (de 1 a 3).
- Campo `_concluida`, começa `false`, com `get concluida`.
- `marcarComoConcluida()`.
- `toString()`: `[X]` ou `[ ]`, descrição e prioridade.

### Programa Main (pasta `app/`)

Menu: 1 adicionar, 2 listar todas, 3 marcar como concluída, 4 remover, 5 listar pendentes, 0 sair.

- Marcar e remover listam as tarefas numeradas e validam o número.
- As pendentes saem de uma lista filtrada nova.
- Lista vazia mostra `Nenhuma tarefa cadastrada.`

## Estrutura de pastas

```text
minhas-solucoes/modulo-09/ex03/
  model/
    Tarefa.ts
  util/
    Teclado.ts
  app/
    Main.ts
```

## Exemplo de saída (adicionar, concluir, listar pendentes e sair)

```text

=== LISTA DE TAREFAS ===
1. Adicionar tarefa
2. Listar todas
3. Marcar como concluida
4. Remover tarefa
5. Listar apenas pendentes
0. Sair
Escolha uma opcao: 1
Descricao: Estudar POO
Prioridade (1-baixa, 2-media, 3-alta): 3
Tarefa adicionada.

=== LISTA DE TAREFAS ===
1. Adicionar tarefa
2. Listar todas
3. Marcar como concluida
4. Remover tarefa
5. Listar apenas pendentes
0. Sair
Escolha uma opcao: 1
Descricao: Comprar pao
Prioridade (1-baixa, 2-media, 3-alta): 1
Tarefa adicionada.

=== LISTA DE TAREFAS ===
1. Adicionar tarefa
2. Listar todas
3. Marcar como concluida
4. Remover tarefa
5. Listar apenas pendentes
0. Sair
Escolha uma opcao: 3
1 - [ ] Estudar POO (prioridade 3)
2 - [ ] Comprar pao (prioridade 1)
Numero da tarefa concluida: 1
Tarefa marcada como concluida.

=== LISTA DE TAREFAS ===
1. Adicionar tarefa
2. Listar todas
3. Marcar como concluida
4. Remover tarefa
5. Listar apenas pendentes
0. Sair
Escolha uma opcao: 5
1 - [ ] Comprar pao (prioridade 1)

=== LISTA DE TAREFAS ===
1. Adicionar tarefa
2. Listar todas
3. Marcar como concluida
4. Remover tarefa
5. Listar apenas pendentes
0. Sair
Escolha uma opcao: 0
Encerrando o programa.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Concluir muda o objeto que já está na lista
- [ ] Listar pendentes não altera a lista principal
- [ ] Número fora da faixa é recusado com mensagem

## Dica

Marcar e remover pedem a mesma coisa: escolher um número da lista. Uma função que devolve a posição escolhida serve às duas.

---

Gabarito: [gabaritos/modulo-09/ex03-lista-de-tarefas/](../../gabaritos/modulo-09/ex03-lista-de-tarefas/), depois de tentar, não antes.
