# Exercício 02 — Pedido de lanchonete (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 45 min | tipos que se combinam, lista de objetos tipados, `switch` sobre união literal |

## Objetivo

Combinar vários tipos (um tipo que usa outro, uma lista de objetos, uma união literal) e escrever funções que os usam, incluindo uma que decide o que fazer conforme o valor de um tipo de valores permitidos.

## Requisitos

Trabalhe em `minhas-solucoes/modulo-01/ex02/`, com as pastas `types/`, `util/` e `app/`.

### Passo 1: os tipos (pasta `types/`)

- `StatusPedido.ts`: união literal com `"aberto"`, `"pago"`, `"entregue"` e `"cancelado"`.
- `ItemPedido.ts`: `interface` com `nome` (`string`), `quantidade` (`number`) e `precoUnitario` (`number`).
- `Pedido.ts`: `interface` com
  - `numero` (`number`, somente leitura),
  - `cliente` (`string`),
  - `itens` (**lista** de `ItemPedido`),
  - `status` (`StatusPedido`),
  - `observacao` (`string`, opcional).

### Passo 2: as funções (arquivo `util/pedidos.ts`)

- `calcularTotal(pedido: Pedido): number`: soma `quantidade * precoUnitario` de todos os itens.
- `descreverStatus(status: StatusPedido): string`: devolve um texto legível por status, usando `switch`: `"Aguardando pagamento"` (aberto), `"Em preparo"` (pago), `"Entregue"` e `"Cancelado"`.
- `avancarStatus(status: StatusPedido): StatusPedido`: devolve a próxima etapa: `aberto` → `pago` → `entregue`. `entregue` e `cancelado` são finais: continuam como estão.
- `resumirPedido(pedido: Pedido): string`: devolve um texto como `Pedido #1 - Ana: 2 item(ns), total R$ 31.00 [Aguardando pagamento]`.

### Passo 3: o programa (arquivo `app/TestePedidos.ts`)

1. Crie três pedidos: um `"aberto"` com dois itens, um `"pago"` com observação, e um `"cancelado"`.
2. Imprima o resumo de cada um (seção "Antes").
3. Avance o status de cada pedido com `avancarStatus` e imprima os resumos de novo (seção "Depois"). Quando existir observação, imprima-a numa linha extra.

## Estrutura de pastas

```text
types/
  StatusPedido.ts
  ItemPedido.ts
  Pedido.ts
util/
  pedidos.ts
app/
  TestePedidos.ts
```

## Exemplo de saída

```text
=== Antes ===
Pedido #1 - Ana: 2 item(ns), total R$ 31.00 [Aguardando pagamento]
Pedido #2 - Bruno: 1 item(ns), total R$ 21.00 [Em preparo]
Pedido #3 - Carla: 1 item(ns), total R$ 9.00 [Cancelado]

=== Depois de avancar o status ===
Pedido #1 - Ana: 2 item(ns), total R$ 31.00 [Em preparo]
Pedido #2 - Bruno: 1 item(ns), total R$ 21.00 [Entregue]
  Observacao: sem cebola
Pedido #3 - Carla: 1 item(ns), total R$ 9.00 [Cancelado]
```

Os nomes e valores dos itens são livres; use os que quiser, desde que as contas fechem.

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem nenhum erro
- [ ] Os três tipos estão em arquivos separados em `types/`; `Pedido` importa `ItemPedido` e `StatusPedido` com `import type`
- [ ] `itens` é uma lista tipada (`ItemPedido[]`)
- [ ] `descreverStatus` e `avancarStatus` usam `switch` e cobrem os **quatro** status
- [ ] Nenhum `status` é declarado como `string` solta
- [ ] A observação (opcional) só é impressa quando existe
- [ ] Se você apagar um dos `case` de `descreverStatus`, o `tsc` reclama (teste, depois desfaça)

## Dica

O `switch` sobre uma união literal é um dos melhores presentes do TypeScript: com todos os valores cobertos e **sem** `default`, o `tsc` consegue garantir que a função sempre devolve algo. Se esquecer um caso, ele avisa.

---

Gabarito: [gabaritos/modulo-01/ex02-pedido-de-lanchonete/](../../gabaritos/modulo-01/ex02-pedido-de-lanchonete/), depois de tentar, não antes.
