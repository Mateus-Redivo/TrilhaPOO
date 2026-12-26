# Revisão 3 — O balcão (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | `readline` com `async`/`await`, conversão de texto, menu, `Map` |

## Objetivo

Juntar coleção e entrada do usuário em um programa que não cai quando alguém digita errado.

## Requisitos

### Classe Teclado (pasta `util/`)

- Recebe a interface de leitura no construtor.
- `lerTexto(pergunta)`: repete até vir algo.
- `lerInteiro(pergunta, minimo, maximo)`: repete até vir um inteiro no intervalo.

### Classe Exposicao (pasta `model/`)

- `readonly nome`, vagas privadas (começam em 20), `reservar(n): boolean` e `toString()`.

### Programa Main (pasta `app/`)

Menu com `1 - Nova exposicao`, `2 - Reservar`, `3 - Listar`, `0 - Sair`, guardando as exposições em um `Map` pelo nome.

- Nome repetido é recusado.
- Reservar pede o nome; se não existir, avisa.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/dados-e-interacao/ex03/
  util/
    Teclado.ts
  model/
    Exposicao.ts
  app/
    Main.ts
```

## Exemplo de saída

Com a entrada abaixo, uma linha por resposta: `3`, `1`, `Aguas`, `1`, `Aguas`, `abc`, `2`, `Retratos`, `2`, `Aguas`, `25`, `3`, `3`, `0`. O que é digitado não aparece na transcrição.

```text
1 - Nova exposicao | 2 - Reservar | 3 - Listar | 0 - Sair
Opcao: Nenhuma exposicao.

1 - Nova exposicao | 2 - Reservar | 3 - Listar | 0 - Sair
Opcao: Nome: Exposicao cadastrada.

1 - Nova exposicao | 2 - Reservar | 3 - Listar | 0 - Sair
Opcao: Nome: Exposicao ja cadastrada.

1 - Nova exposicao | 2 - Reservar | 3 - Listar | 0 - Sair
Opcao: Digite um numero de 0 a 3.
Opcao: Nome: Exposicao nao encontrada.

1 - Nova exposicao | 2 - Reservar | 3 - Listar | 0 - Sair
Opcao: Nome: Vagas: Digite um numero de 1 a 20.
Vagas: Reserva feita.

1 - Nova exposicao | 2 - Reservar | 3 - Listar | 0 - Sair
Opcao: Aguas (17 vagas)

1 - Nova exposicao | 2 - Reservar | 3 - Listar | 0 - Sair
Opcao: Ate mais.
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Letras onde se espera número não derrubam o programa
- [ ] O nome repetido não substitui a exposição que já existe
- [ ] Nunca há mais de 20 vagas reservadas em uma exposição

## Dica

`set` em uma chave que já existe substitui o valor. Pergunte com `has` antes.

---

Gabarito: [ex03-o-balcao](../../gabaritos/revisoes/dados-e-interacao/ex03-o-balcao/), depois de tentar, não antes.

Pré-requisito: [Módulo 10 — Igualdade de objetos](../../modulo-10-igualdade-de-objetos/).
