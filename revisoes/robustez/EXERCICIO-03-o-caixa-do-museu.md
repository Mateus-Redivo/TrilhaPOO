# Revisão 3 — O caixa do museu (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | erros próprios, menu com `readline`, funções pequenas, classes com uma responsabilidade |

## Objetivo

Escrever um menu em que cada falha tem a sua mensagem e nenhuma função faz tudo.

## Requisitos

### Erros (pasta `exception/`)

- `TurnoNaoEncontradoError` e `LotacaoError`.

### Classes (pasta `model/`)

- `Turno`: `numero`, `nome`, vagas; `reservar(n)` lança `LotacaoError`.
- `Museu`: a lista de turnos; `reservar(numero, n)` lança os dois erros.

### Programa Main (pasta `app/`)

- Turnos no código: 1 (manha, 3 vagas) e 2 (tarde, 10).
- Menu: `1 - Reservar`, `2 - Listar`, `0 - Sair`.
- Uma função `explicar(erro: unknown): string` que conhece os dois erros e relança o resto.
- Quantidade que não é inteiro positivo é recusada no menu.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/robustez/ex03/
  exception/
    TurnoNaoEncontradoError.ts
    LotacaoError.ts
  model/
    Turno.ts
    Museu.ts
  app/
    Main.ts
```

## Exemplo de saída

Com a entrada abaixo, uma linha por resposta: `1`, `9`, `1`, `1`, `1`, `5`, `1`, `1`, `abc`, `1`, `1`, `2`, `2`, `0`. O que é digitado não aparece na transcrição.

```text
1 - Reservar | 2 - Listar | 0 - Sair
Opcao: Turno: Quantidade: Turno 9 nao existe.

1 - Reservar | 2 - Listar | 0 - Sair
Opcao: Turno: Quantidade: Lotacao: restam so 3 vaga(s).

1 - Reservar | 2 - Listar | 0 - Sair
Opcao: Turno: Quantidade: A quantidade deve ser um inteiro positivo.

1 - Reservar | 2 - Listar | 0 - Sair
Opcao: Turno: Quantidade: Reserva feita.

1 - Reservar | 2 - Listar | 0 - Sair
Opcao: 1) manha (1 vagas)
2) tarde (10 vagas)

1 - Reservar | 2 - Listar | 0 - Sair
Opcao: Ate mais.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Turno inexistente, lotação e letras têm mensagens diferentes
- [ ] `model/` não usa `console`
- [ ] Nenhum `catch` vazio

## Dica

`Number("abc")` vale `NaN`, e `Number.isInteger(NaN)` é `false`: uma conferência só cobre letras e frações.

---

Gabarito: [ex03-o-caixa-do-museu](../../gabaritos/revisoes/robustez/ex03-o-caixa-do-museu/), depois de tentar, não antes.

Pré-requisito: [Módulo 16 — Refatoração](../../modulo-16-refatoracao/).
