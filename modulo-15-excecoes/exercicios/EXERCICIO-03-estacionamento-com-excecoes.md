# Exercício 03 — Estacionamento (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | erro com dados, `Set`, validação de formato |

## Objetivo

Lançar erros diferentes para situações diferentes e decidir onde cada um deve ser tratado.

## Requisitos

### Erros (pasta `exception/`)

- `VagaOcupadaError`: guarda o número da vaga.
- `TicketInvalidoError`: recebe o ticket.

### Classe Estacionamento (pasta `model/`)

- `Set<number>` com as vagas ocupadas.
- `entrar(vaga)`: recusa vaga ocupada.
- `sair(ticket)`: o ticket válido tem a forma `TK-` seguida de números. Recusa formato errado e vaga que não está ocupada.

### Programa TesteEstacionamento (pasta `app/`)

1. Entre na vaga 12 e tente entrar de novo, mostrando a vaga a partir do erro.
2. Saia com `TK-012`.
3. Tente sair com `abc` e com `TK-099`. Escreva num comentário por que decidiu usar `try` ali.

## Estrutura de pastas

```text
minhas-solucoes/modulo-15/ex03/
  exception/
    VagaOcupadaError.ts
    TicketInvalidoError.ts
  model/
    Estacionamento.ts
  app/
    TesteEstacionamento.ts
```

## Exemplo de saída

```text
Entrada confirmada na vaga 12.
Falha na vaga 12
Saida confirmada da vaga 12.
Erro: Ticket invalido: abc
Erro: Ticket invalido: TK-099
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O número da vaga exibido vem do objeto de erro
- [ ] Cada `catch` repassa o que não for o erro esperado

## Dica

`ticket.match(/^TK-(\d+)$/)?.[1]` devolve os dígitos ou `undefined`.

---

Gabarito: [gabaritos/modulo-15/ex03-estacionamento-com-excecoes/](../../gabaritos/modulo-15/ex03-estacionamento-com-excecoes/), depois de tentar, não antes.
