# Revisão 3 — O caixa do cinema (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | exceções, refatoração em métodos e classes, menu, leitura validada |

## Objetivo

Escrever um menu em que cada falha tem a sua mensagem e nenhum método faz tudo.

## Requisitos

### Exceções (pacote `exception`)

- `SessaoNaoEncontradaException`: checked, com o número procurado na mensagem.
- `LotacaoException`: checked.

### Classes (pacote `model`)

- `Sessao`: `numero`, `filme`, `livres`; `vender(int) throws LotacaoException`.
- `Cinema`: a lista de sessões; `vender(int numero, int quantidade)` lança as duas exceções.

### Classe Main (pacote `app`)

- Cadastre no código a sessão 1 (O Farol, 3 lugares) e a sessão 2 (Mar Aberto, 10).
- Menu: `1 - Vender`, `2 - Listar`, `0 - Sair`.
- Um método `lerInteiro` que repete enquanto a conversão falhar.
- Quantidade menor ou igual a zero é recusada no menu, antes de chamar o cinema.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/robustez/ex03/
  exception/
    SessaoNaoEncontradaException.java
    LotacaoException.java
  model/
    Sessao.java
    Cinema.java
  app/
    Main.java
```

## Exemplo de saída

Com a entrada abaixo, uma linha por resposta: `1`, `9`, `1`, `1`, `1`, `5`, `x`, `1`, `1`, `2`, `2`, `0`. O que é digitado não aparece na transcrição.

```text
1 - Vender | 2 - Listar | 0 - Sair: Sessao: Quantidade: Sessao 9 nao existe.

1 - Vender | 2 - Listar | 0 - Sair: Sessao: Quantidade: Lotacao: Restam so 3 lugar(es).

1 - Vender | 2 - Listar | 0 - Sair: Digite um numero inteiro.

1 - Vender | 2 - Listar | 0 - Sair: Sessao: Quantidade: Venda feita.

1 - Vender | 2 - Listar | 0 - Sair: 1) O Farol (1 livres)
2) Mar Aberto (10 livres)

1 - Vender | 2 - Listar | 0 - Sair: Ate mais.
```

## Critérios de aceitação

- [ ] Sessão inexistente, lotação e letras têm mensagens diferentes
- [ ] `main` só tem o laço do menu
- [ ] `Cinema` e `Sessao` não usam `System.out`
- [ ] Nenhum `catch` vazio

## Dica

Quem lança a exceção é o `model`; quem escreve a mensagem na tela é o `app`.

---

Gabarito: [ex03-o-caixa-do-cinema](../../gabaritos/revisoes/robustez/ex03-o-caixa-do-cinema/), depois de tentar, não antes.

Pré-requisito: [Módulo 15 — Refatoração](../../modulo-15-refatoracao/).
