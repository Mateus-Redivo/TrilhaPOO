# Exercício 02 — Livraria (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 45 min | identidade, `some`, cadastro sem repetição |

## Objetivo

Impedir que o mesmo livro entre duas vezes, mesmo quando alguém digita o título de outro jeito.

## Requisitos

### Classe Livro (pasta `model/`)

- `readonly isbn`, `titulo` e `autor`.
- `mesmoLivro(outro: Livro): boolean`: só o ISBN decide.
- `toString()`.

### Classe Livraria (pasta `model/`)

- Lista privada de livros, entregue como `readonly Livro[]`.
- `possui(livro: Livro): boolean`
- `cadastrar(livro: Livro): boolean`: devolve `false` se o livro já existir.

### Programa TesteLivraria (pasta `app/`)

1. Cadastre Dom Casmurro (9788535902778), O Cortico (9788525406958) e Iracema (9788535911015).
2. Imprima o catálogo.
3. Pergunte `possui` com um objeto novo de ISBN existente e dados diferentes, e com um ISBN que não existe.
4. Pergunte `includes` com o mesmo objeto do passo 3 e compare as respostas.
5. Tente cadastrá-lo e avise que foi recusado.

## Estrutura de pastas

```text
minhas-solucoes/modulo-10/ex02/
  model/
    Livro.ts
    Livraria.ts
  app/
    TesteLivraria.ts
```

## Exemplo de saída

```text
--- Catalogo ---
9788535902778 Dom Casmurro (Machado de Assis)
9788525406958 O Cortico (Aluisio Azevedo)
9788535911015 Iracema (Jose de Alencar)

possui(isbn existente) -> true
possui(isbn inexistente) -> false
includes(isbn existente) -> false

Livro com isbn 9788535902778 ja esta cadastrado. Cadastro recusado.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A regra de identidade está só em `mesmoLivro`
- [ ] Quem impede a repetição é a `Livraria`, não o programa

## Dica

`some` responde "existe pelo menos um que satisfaz?".

---

Gabarito: [gabaritos/modulo-10/ex02-livraria/](../../gabaritos/modulo-10/ex02-livraria/), depois de tentar, não antes.
