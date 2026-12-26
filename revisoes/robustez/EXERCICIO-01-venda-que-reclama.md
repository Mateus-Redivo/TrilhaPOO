# Revisão 1 — A venda que reclama (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 1h | exceção checked e unchecked, exceção com atributos, `try`/`catch`/`finally` |

## Objetivo

Trocar o `false` que ninguém olha por uma exceção que diz o que aconteceu.

## Requisitos

### Exceções (pacote `exception`)

- `LotacaoException`: checked. Recebe quantos lugares foram pedidos e quantos restam, guarda o restante, com `getRestantes()`.

### Classe Sessao (pacote `model`)

- Atributo `livres`, recebido no construtor.
- `vender(int quantidade) throws LotacaoException`: quantidade menor ou igual a zero é erro de quem programou e lança `IllegalArgumentException`; pedido maior que o restante lança `LotacaoException`.

### Classe TesteVenda (pacote `app`)

Com uma sessão de 5 lugares, tente vender 3, depois 4, depois 0 e depois 2. Faça isso com um método que trata as duas exceções e sempre imprime os lugares livres no `finally`.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/robustez/ex01/
  exception/
    LotacaoException.java
  model/
    Sessao.java
  app/
    TesteVenda.java
```

## Exemplo de saída

```text
Vendidos: 3
Livres: 2
Lotacao: Pedidos 4, restam 2. Ofereca 2.
Livres: 2
Pedido invalido: Quantidade deve ser positiva.
Livres: 2
Vendidos: 2
Livres: 0
```

## Critérios de aceitação

- [ ] Uma venda que falha não muda os lugares livres
- [ ] Não há `catch (Exception e)`
- [ ] A mensagem da lotação usa `getRestantes()`
- [ ] O `finally` roda nas quatro tentativas

## Dica

Valide tudo antes de alterar o atributo: se a exceção é lançada antes, não há nada para desfazer.

---

Gabarito: [ex01-venda-que-reclama](../../gabaritos/revisoes/robustez/ex01-venda-que-reclama/), depois de tentar, não antes.

Pré-requisito: [Módulo 15 — Refatoração](../../modulo-15-refatoracao/).
