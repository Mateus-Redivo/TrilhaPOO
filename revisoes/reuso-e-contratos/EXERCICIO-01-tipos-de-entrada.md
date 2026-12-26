# Revisão 1 — Os tipos de entrada (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 1h | classe abstrata, `extends`, `super`, `override`, `protected`, polimorfismo, `reduce` |

## Objetivo

Calcular o preço de entradas diferentes sem perguntar o tipo de nenhuma.

## Requisitos

### Classe abstrata Entrada (pasta `model/`)

- Recebe o `visitante` e o `precoBase`, guardado como `protected`.
- `abstract preco(): number`
- `descricao(): string`: `"Entrada"` por padrão.
- `toString()`: descrição, visitante e preço.

### Subclasses

| Classe | Herda de | Preço | Descrição |
| --- | --- | --- | --- |
| `Inteira` | `Entrada` | o preço base | `Inteira` |
| `Meia` | `Entrada` | metade do base | `Meia` |
| `ComGuia` | `Inteira` | o da inteira mais 12 | a da superclasse seguida de ` com guia` |

### Programa TesteEntradas (pasta `app/`)

Monte uma `Entrada[]` com uma de cada, preço base 20, imprima e some com `reduce`.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/reuso-e-contratos/ex01/
  model/
    Entrada.ts
    Inteira.ts
    Meia.ts
    ComGuia.ts
  app/
    TesteEntradas.ts
```

## Exemplo de saída

```text
Inteira - Ana - R$ 20.00
Meia - Bia - R$ 10.00
Inteira com guia - Caio - R$ 32.00
Total: R$ 62.00
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `new Entrada(...)` é recusado pelo `tsc`
- [ ] `ComGuia` usa `super.preco()` e `super.descricao()`
- [ ] Todo método sobrescrito leva `override`
- [ ] Não há `instanceof` nem `switch`

## Dica

`toString()` escrito uma vez, na classe abstrata, serve para todas as filhas.

---

Gabarito: [ex01-tipos-de-entrada](../../gabaritos/revisoes/reuso-e-contratos/ex01-tipos-de-entrada/), depois de tentar, não antes.

Pré-requisito: [Módulo 14 — Interfaces](../../modulo-14-interfaces/).
