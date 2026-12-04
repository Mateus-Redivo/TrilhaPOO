# Exercício 02 — Sistema de biblioteca (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | classes, objetos, estado do objeto, `get`/`set`, propriedade só de leitura |

## Objetivo

Modelar duas classes que representam entidades reais e fazer o estado de um objeto mudar ao longo do programa (livro emprestado / devolvido). Você também vai decidir qual atributo **não** deve ter setter.

## Requisitos

### Classe Livro (pasta `model/`)

Atributos (`private`, com `_`):

- `_titulo` (`string`)
- `_autor` (`string`)
- `_numeroPaginas` (`number`)
- `_disponivel` (`boolean`), valor inicial `true`

Construtor:

- Receba `titulo`, `autor` e `numeroPaginas` como parâmetros.
- Configure `_disponivel` como `true` automaticamente (o chamador não passa esse valor).

Métodos:

- `emprestar()`: altera `_disponivel` para `false` e imprime mensagem de sucesso; se o livro já estiver emprestado, apenas avisa
- `devolver()`: altera `_disponivel` para `true` e imprime mensagem; se já estiver disponível, apenas avisa
- `exibirInfo()`: mostra todas as informações do livro em uma linha
- Getters para todos os atributos
- Setters para `titulo`, `autor` e `numeroPaginas`. **`disponivel` fica só com o getter**: quem muda esse estado são `emprestar()` e `devolver()`, que conferem a situação do livro antes. Um setter deixaria qualquer código de fora marcar um livro como emprestado sem passar por essas regras.

### Classe Usuario (pasta `model/`)

Atributos (`private`, com `_`):

- `_nome` (`string`)
- `_email` (`string`)
- `_idade` (`number`)

Construtor:

- Receba todos os atributos como parâmetros.

Métodos:

- `exibirDados()`: mostra as informações do usuário
- Getters e setters para todos os atributos

### Programa TesteBiblioteca (pasta `app/`)

1. Crie 2 livros diferentes e exiba os dois.
2. Empreste um livro e imprima-o depois da operação.
3. Tente emprestar de novo o mesmo livro.
4. Devolva o livro e imprima-o.
5. Crie 1 usuário e exiba seus dados.

## Estrutura de pastas

```text
minhas-solucoes/modulo-05/ex02/
  model/
    Livro.ts
    Usuario.ts
  app/
    TesteBiblioteca.ts
```

## Exemplo de saída

```text
=== SISTEMA DE BIBLIOTECA ===

1. Criando livros:
Livro: Programacao em TypeScript | Autor: Desconhecido | Paginas: 1024 | Disponivel: true
Livro: Python | Autor: Floresta | Paginas: 25 | Disponivel: true

2. Testando emprestimo:
O livro 'Programacao em TypeScript' foi emprestado com sucesso!
Livro: Programacao em TypeScript | Autor: Desconhecido | Paginas: 1024 | Disponivel: false

3. Emprestando de novo o mesmo livro:
O livro 'Programacao em TypeScript' nao esta disponivel para emprestimo.

4. Testando devolucao:
O livro 'Programacao em TypeScript' foi devolvido com sucesso!
Livro: Programacao em TypeScript | Autor: Desconhecido | Paginas: 1024 | Disponivel: true

5. Dados do usuario:
Nome: Joao Silva | Email: joao@email.com | Idade: 25

=== FIM DO TESTE ===
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `disponivel` nasce `true` sem ser passado no construtor
- [ ] `emprestar()` em livro já emprestado avisa e não "empresta duas vezes"
- [ ] As mensagens usam o título do livro (nada de mensagem genérica)
- [ ] `livro.disponivel = false` fora da classe é recusado pelo `tsc` (teste, leia a mensagem e apague a linha)
- [ ] A saída bate com o roteiro do teste (os textos podem variar, o comportamento não)

## Dica

Comece pela classe `Livro` e teste empréstimo e devolução antes de escrever o `Usuario`. Em `emprestar()` e em `devolver()`, a primeira pergunta é sempre: em que estado o livro está agora?

## Desafio extra (opcional)

Adicione um atributo `_livroEmprestado` ao `Usuario`, do tipo `Livro | undefined`, e os métodos `pegarEmprestado(livro: Livro)` e `devolverLivro()`, fazendo o usuário só poder ter um livro por vez (antes de usar o atributo, confira se ele é diferente de `undefined`). É um gostinho de como objetos se relacionam, tema que cresce nos próximos módulos.

---

Gabarito: [gabaritos/modulo-05/ex02-biblioteca/](../../gabaritos/modulo-05/ex02-biblioteca/), depois de tentar, não antes.
