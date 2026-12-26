# Revisão 3 — O balcão (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | menu com `Scanner`, leitura validada, `ArrayList`, `equals` |

## Objetivo

Juntar lista, comparação e entrada do usuário em um programa que não cai quando alguém digita errado.

## Requisitos

### Classe Sessao (pacote `model`)

- Atributos privados: `filme`, `horario`, `livres` (começa em 20).
- `vender(int quantidade)`: `boolean`.
- `equals`/`hashCode` por filme e horário.
- `toString()` no formato do exemplo.

### Classe Leitura (pacote `util`)

Métodos `static` que recebem o `Scanner`:

- `texto(scanner, mensagem)`: repete até vir algo que não seja vazio.
- `inteiro(scanner, mensagem, min, max)`: repete até vir um número no intervalo.

### Classe Main (pacote `app`)

Menu com `1 - Nova sessao`, `2 - Vender`, `3 - Listar`, `0 - Sair`.

- A sessão repetida (mesmo filme e horário) é recusada.
- Vender pede o número que aparece na listagem, a partir de 1. Sem sessões cadastradas, avisa e volta ao menu.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/dados-e-interacao/ex03/
  model/
    Sessao.java
  util/
    Leitura.java
  app/
    Main.java
```

## Exemplo de saída

Com a entrada abaixo, uma linha por resposta: `2`, `1`, `O Farol`, `19h`, `1`, `O Farol`, `19h`, `abc`, `2`, `1`, `25`, `3`, `3`, `0`. O que é digitado não aparece na transcrição.

```text
1 - Nova sessao | 2 - Vender | 3 - Listar | 0 - Sair
Opcao: Nenhuma sessao cadastrada.

1 - Nova sessao | 2 - Vender | 3 - Listar | 0 - Sair
Opcao: Filme: Horario: Sessao cadastrada.

1 - Nova sessao | 2 - Vender | 3 - Listar | 0 - Sair
Opcao: Filme: Horario: Sessao ja cadastrada.

1 - Nova sessao | 2 - Vender | 3 - Listar | 0 - Sair
Opcao: Digite um numero de 0 a 3.
Opcao: 1) O Farol 19h (20 livres)
Numero da sessao: Quantidade: Digite um numero de 1 a 20.
Quantidade: Venda feita.

1 - Nova sessao | 2 - Vender | 3 - Listar | 0 - Sair
Opcao: 1) O Farol 19h (17 livres)

1 - Nova sessao | 2 - Vender | 3 - Listar | 0 - Sair
Opcao: Ate mais.
```

## Critérios de aceitação

- [ ] Digitar letras onde se espera número não derruba o programa
- [ ] A sessão repetida não entra na lista
- [ ] Vender sem sessão cadastrada não quebra
- [ ] Não há mais de 20 ingressos vendidos por sessão

## Dica

Leia sempre a linha inteira com `nextLine()` e converta com `Integer.parseInt` dentro de um `try`, como no módulo 08.

---

Gabarito: [ex03-o-balcao](../../gabaritos/revisoes/dados-e-interacao/ex03-o-balcao/), depois de tentar, não antes.

Pré-requisito: [Módulo 09 — Igualdade de objetos](../../modulo-09-igualdade-de-objetos/).
