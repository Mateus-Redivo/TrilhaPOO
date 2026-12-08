# Exercício 02 — Agenda de contatos (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 2h | menu, `switch`, lista de objetos, busca por trecho |

## Objetivo

Construir um sistema de terminal completo: menu, lista de objetos e operações de cadastro.

## Requisitos

### Classe Contato (pasta `model/`)

- `readonly nome`, `readonly telefone`, `readonly email`.
- `static emailValido(email: string): boolean`: precisa conter `@`.
- Campo `_favorito`, começa `false`, com `get favorito` e `alternarFavorito()`.
- `toString()`, marcando os favoritos.

### Classe Agenda (pasta `model/`)

- Guarda os contatos e os entrega como `readonly Contato[]`.
- `adicionar`, `remover(posicao)`, `favoritos()` e `buscar(trecho)`. A busca ignora maiúsculas: `ana` encontra `Mariana`.

### Programa Main (pasta `app/`)

Menu com as opções 1 adicionar, 2 listar, 3 buscar, 4 marcar ou desmarcar favorito, 5 remover, 6 listar favoritos e 0 sair. Reaproveite a classe `Teclado` do exercício 01.

- Listagem vazia mostra uma mensagem.
- Favoritar e remover listam os contatos numerados e pedem o número.
- Cada opção tem a própria função.

## Estrutura de pastas

```text
minhas-solucoes/modulo-09/ex02/
  model/
    Contato.ts
    Agenda.ts
  util/
    Teclado.ts
  app/
    Main.ts
```

## Exemplo de saída (adicionar, buscar e sair)

```text

=== AGENDA DE CONTATOS ===
1. Adicionar contato
2. Listar todos
3. Buscar por nome
4. Marcar/desmarcar favorito
5. Remover contato
6. Listar apenas favoritos
0. Sair
Escolha uma opcao: 1
Nome: Mariana
Telefone: 99999-0000
E-mail: mariana@email.com
Contato adicionado com sucesso!

=== AGENDA DE CONTATOS ===
1. Adicionar contato
2. Listar todos
3. Buscar por nome
4. Marcar/desmarcar favorito
5. Remover contato
6. Listar apenas favoritos
0. Sair
Escolha uma opcao: 3
Buscar por: ana
1 - Contato [nome=Mariana, telefone=99999-0000, email=mariana@email.com]

=== AGENDA DE CONTATOS ===
1. Adicionar contato
2. Listar todos
3. Buscar por nome
4. Marcar/desmarcar favorito
5. Remover contato
6. Listar apenas favoritos
0. Sair
Escolha uma opcao: 0
Agenda encerrada.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] As 7 opções funcionam e o programa só encerra na opção 0
- [ ] Letra onde se espera número não derruba o programa
- [ ] Nenhum contato entra com campo vazio ou e-mail sem `@`
- [ ] A `Agenda` não usa o teclado

## Dica

Faça o menu funcionar com opções que só imprimem uma mensagem e preencha uma por vez.

## Desafio extra (opcional)

Impeça dois contatos com o mesmo telefone. Qual método da `Agenda` responderia "esse telefone já existe"?

---

Gabarito: [gabaritos/modulo-09/ex02-agenda-de-contatos/](../../gabaritos/modulo-09/ex02-agenda-de-contatos/), depois de tentar, não antes.
