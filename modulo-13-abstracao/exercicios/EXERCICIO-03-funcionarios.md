# Exercício 03 — Sistema de funcionários (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 2h | classe abstrata, sobrecarga, sobrescrita, polimorfismo |

## Objetivo

Juntar o bloco inteiro numa folha de pagamento que não pergunta o cargo de ninguém.

## Requisitos

### Classe abstrata Funcionario (pasta `model/`)

- `readonly nome`, salário base `protected`, departamento privado com `get`.
- `abstract get cargo()`, `abstract salario()` e `abstract bonus()`.
- `promover(novoDepartamento?: string)`: com departamento, muda; sem, promove no mesmo.
- `exibirInfo()`.

### Classe Vendedor (pasta `model/`)

- Recebe também a comissão (0.05 é 5%). Vendas começam em zero.
- Salário: base mais vendas vezes comissão.
- Bônus: 10% das vendas quando passam de 10000, senão zero.
- `registrarVenda` com sobrecarga: `(valor: number, cliente?: string)` e `(valores: number[])`.

### Classe Gerente (pasta `model/`)

- Recebe também o tamanho da equipe.
- Salário: base vezes 1,5.
- Bônus: 20% da base com 5 pessoas ou mais, senão 10%.
- `definirMeta(valor, meses)`: sem valor, a meta é 10000 por pessoa da equipe; sem meses, é 1.

### Programa TesteFuncionarios (pasta `app/`)

1. Crie Ana, vendedora (3000, "Vendas", 0.05), e Carlos, gerente (8000, "Vendas", 6).
2. Use as duas formas de `promover`, as três vendas (4000; 2500 para um cliente; a lista 3000 e 3800) e as três formas de `definirMeta`.
3. Percorra um `Funcionario[]`, mostrando salário e bônus e somando o custo total.

## Estrutura de pastas

```text
minhas-solucoes/modulo-13/ex03/
  model/
    Funcionario.ts
    Vendedor.ts
    Gerente.ts
  app/
    TesteFuncionarios.ts
```

## Exemplo de saída

```text
--- Mais de um jeito de chamar ---
Ana foi promovido(a) para o departamento: Vendas Premium
Ana foi promovido(a) no mesmo departamento: Vendas Premium
Venda de R$ 4000.00
Venda de R$ 2500.00 para Mercado Central
Venda de R$ 3000.00
Venda de R$ 3800.00
Meta de Carlos: R$ 80000.00 em 1 mes(es)
Meta de Carlos: R$ 200000.00 em 3 mes(es)
Meta de Carlos: R$ 60000.00 em 1 mes(es)

--- Folha de pagamento ---
Ana | Vendedor | Vendas Premium
  salario: R$ 3665.00 | bonus: R$ 1330.00
Carlos | Gerente | Vendas
  salario: R$ 12000.00 | bonus: R$ 1600.00

Custo total: R$ 18595.00
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `registrarVenda` tem duas assinaturas e um corpo
- [ ] O laço da folha não usa `instanceof`
- [ ] A soma de vendas está escrita num lugar só

## Dica

`Array.isArray(valores)` estreita o tipo entre `number` e `number[]`.

---

Gabarito: [gabaritos/modulo-13/ex03-funcionarios/](../../gabaritos/modulo-13/ex03-funcionarios/), depois de tentar, não antes.
