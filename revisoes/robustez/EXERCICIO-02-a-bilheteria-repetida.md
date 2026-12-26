# Revisão 2 — A bilheteria repetida (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h15 | refatoração, extração de função e de classe, constantes, `Record`, `tsc` como rede |

## Objetivo

Melhorar a estrutura de um programa sem mudar uma vírgula do que ele imprime.

## Requisitos

Parta do [antes.ts](antes.ts). Antes de mexer, execute e guarde a saída.

```bash
node antes.ts
```

Depois refatore em `types/`, `model/` e `app/`:

- Um tipo `Categoria` com os três valores possíveis.
- Um `Record<Categoria, number>` com o fator de cada uma, no lugar da cadeia de `if`.
- Uma classe `Compra` que calcula o próprio total.
- Uma lista no lugar das variáveis numeradas.

Faça uma mudança pequena de cada vez, rodando `npx tsc --noEmit` e o programa entre elas.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/robustez/ex02/
  types/
    Categoria.ts
  model/
    Compra.ts
  app/
    bilheteria.ts
```

## Exemplo de saída

```text
Cliente: Ana
Entradas: 2
Total: R$ 20.00
---
Cliente: Bia
Entradas: 4
Total: R$ 72.00
---
Cliente: Caio
Entradas: 1
Total: R$ 8.00
---
Arrecadado: R$ 100.00
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A saída é idêntica, linha por linha, à do programa original
- [ ] A regra de desconto aparece uma vez só
- [ ] Não sobra número solto na regra
- [ ] Criar uma quarta categoria sem informar o fator é recusado pelo `tsc`

## Dica

Comece extraindo uma função `calcularTotal` ainda dentro do mesmo arquivo. Só depois crie a classe.

---

Gabarito: [ex02-a-bilheteria-repetida](../../gabaritos/revisoes/robustez/ex02-a-bilheteria-repetida/), depois de tentar, não antes.

Pré-requisito: [Módulo 16 — Refatoração](../../modulo-16-refatoracao/).
