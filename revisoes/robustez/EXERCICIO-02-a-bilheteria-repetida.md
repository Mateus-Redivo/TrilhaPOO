# Revisão 2 — A bilheteria repetida (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h15 | refatoração, extração de classe e método, constantes, lista no lugar de variáveis numeradas |

## Objetivo

Melhorar a estrutura de um programa sem mudar uma vírgula do que ele imprime.

## Requisitos

Parta do [Bilheteria.java](Bilheteria.java). Antes de mexer, compile, execute e guarde a saída.

```bash
javac -d bin Bilheteria.java
java -cp bin Bilheteria
```

Depois refatore em `model/` e `app/`:

- Uma classe `Compra` (cliente, idade, quantidade) que sabe calcular o próprio total.
- Uma lista de compras no lugar das variáveis numeradas.
- Constantes com nome para cada número da regra.
- O `main` só monta a lista, percorre e soma.

Faça uma mudança pequena de cada vez, compilando e rodando entre elas.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/robustez/ex02/
  model/
    Compra.java
  app/
    Bilheteria.java
```

## Exemplo de saída

```text
Cliente: Ana
Ingressos: 2
Total: R$ 60.0
---
Cliente: Bia
Ingressos: 4
Total: R$ 50.0
---
Cliente: Caio
Ingressos: 1
Total: R$ 15.0
---
Arrecadado: R$ 125.0
```

## Critérios de aceitação

- [ ] A saída é idêntica, linha por linha, à do programa original
- [ ] A regra de desconto aparece uma vez só
- [ ] Não sobra número solto na regra
- [ ] Acrescentar um quarto cliente é uma linha nova

## Dica

Comece extraindo o cálculo para um método ainda dentro de `Bilheteria`. Só depois crie a classe.

---

Gabarito: [ex02-a-bilheteria-repetida](../../gabaritos/revisoes/robustez/ex02-a-bilheteria-repetida/), depois de tentar, não antes.

Pré-requisito: [Módulo 15 — Refatoração](../../modulo-15-refatoracao/).
