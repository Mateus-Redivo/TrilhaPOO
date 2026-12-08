# Exercício 01 — Formas de pagamento (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 45 min | `interface`, `implements`, polimorfismo por interface |

## Objetivo

Escrever uma interface cumprida por duas classes sem parentesco.

## Requisitos

### Interface MeioDePagamento (pasta `types/`)

- `readonly descricao: string`
- `valorAPagar(): number`

### Classe Boleto (pasta `model/`)

- Recebe o valor e os dias para vencer.
- Vencido (dias negativos) paga 2% de multa.
- `descricao`: `Boleto (vence em N dias)`.

### Classe Cartao (pasta `model/`)

- Recebe o valor e as parcelas.
- Com mais de uma parcela, 5% de juros.
- `descricao`: `Cartao em Nx`.

### Programa TestePagamentos (pasta `app/`)

1. Monte um `MeioDePagamento[]` com boletos (200, vencido há 3 dias; 150, vence em 5) e cartões (300 em 3x; 100 em 1x).
2. Num laço, mostre cada um e some o total.

## Estrutura de pastas

```text
minhas-solucoes/modulo-14/ex01/
  types/
    MeioDePagamento.ts
  model/
    Boleto.ts
    Cartao.ts
  app/
    TestePagamentos.ts
```

## Exemplo de saída

```text
Boleto (vence em -3 dias): R$ 204.00
Boleto (vence em 5 dias): R$ 150.00
Cartao em 3x: R$ 315.00
Cartao em 1x: R$ 100.00
Total geral: R$ 769.00
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Não há herança entre `Boleto` e `Cartao`
- [ ] Os percentuais são constantes com nome

## Dica

`descricao` pode ser um `get`, porque o texto sai dos outros campos.

---

Gabarito: [gabaritos/modulo-14/ex01-formas-de-pagamento/](../../gabaritos/modulo-14/ex01-formas-de-pagamento/), depois de tentar, não antes.
