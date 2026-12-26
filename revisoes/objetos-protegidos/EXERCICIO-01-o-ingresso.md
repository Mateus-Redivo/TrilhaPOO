# Revisão 1 — O ingresso (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 45 min | sobrecarga de construtores, `this(...)`, `private`, getters, `static final`, `toString()` |

## Objetivo

Criar um ingresso de três jeitos sem repetir a inicialização e sem deixar ninguém mexer nele por fora.

## Requisitos

### Classe Ingresso (pacote `model`)

- Atributos privados: `filme` (String), `preco` (double), `poltrona` (String).
- Constantes privadas `static final`: `PRECO_PADRAO = 30.0` e `SEM_POLTRONA = "livre"`.
- Três construtores: `(filme)`, `(filme, preco)` e `(filme, preco, poltrona)`. Só o mais completo atribui os atributos; os outros chamam o seguinte com `this(...)`.
- Só getters, nenhum setter.
- `toString()` no formato do exemplo.

### Classe TesteIngresso (pacote `app`)

Crie um ingresso com cada construtor e imprima os três.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/objetos-protegidos/ex01/
  model/
    Ingresso.java
  app/
    TesteIngresso.java
```

## Exemplo de saída

```text
O Farol | poltrona livre | R$ 30.0
Noite Fria | poltrona livre | R$ 24.0
Mar Aberto | poltrona F7 | R$ 36.5
```

## Critérios de aceitação

- [ ] Cada atribuição `this.atributo = ...` aparece uma única vez na classe
- [ ] `ingresso.preco = 0;` escrito no `app` não compila
- [ ] Os valores padrão vêm das constantes, sem número solto nos construtores

## Dica

Escreva primeiro o construtor de três parâmetros. Os outros dois ficam com uma linha cada.

---

Gabarito: [ex01-o-ingresso](../../gabaritos/revisoes/objetos-protegidos/ex01-o-ingresso/), depois de tentar, não antes.

Pré-requisito: [Módulo 06 — static e classes utilitárias](../../modulo-06-static-e-classes-utilitarias/).
