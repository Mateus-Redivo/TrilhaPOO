# Exercício 01 — Conversor de moeda (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 45 min | classe utilitária, `static readonly`, método `static` usado por outra classe |

## Objetivo

Praticar uma classe utilitária de conversão, usada por uma classe de domínio.

## Requisitos

### Classe Cambio (pasta `util/`)

- Constante `static readonly TAXA_DOLAR = 5.2` (cotação fixa, só para o exercício).
- `static paraReais(valorEmDolares: number): number`: multiplica pela taxa.
- `static paraDolares(valorEmReais: number): number`: divide pela taxa.
- `private constructor`: ninguém deve criar um objeto `Cambio`.

### Classe ProdutoImportado (pasta `model/`)

Campos:

- `_nome` (`string`)
- `_precoEmDolares` (`number`)

Construtor:

- Recebe os dois valores.

Métodos:

- `exibirPrecoConvertido()`: imprime o nome, o preço em dólares e o preço em reais, os dois com 2 casas decimais. A conversão vem de `Cambio.paraReais(...)`.

### Programa TesteConversor (pasta `app/`)

1. Crie dois produtos: um fone por 45 dólares e um teclado por 89.9.
2. Chame `exibirPrecoConvertido()` nos dois.
3. Converta 100 reais para dólares chamando `Cambio.paraDolares(...)` direto, sem objeto.

## Estrutura de pastas

```text
minhas-solucoes/modulo-07/ex01/
  util/
    Cambio.ts
  model/
    ProdutoImportado.ts
  app/
    TesteConversor.ts
```

## Exemplo de saída

```text
Fone de Ouvido: US$ 45.00 (R$ 234.00)
Teclado Mecanico: US$ 89.90 (R$ 467.48)
R$ 100.00 equivalem a US$ 19.23
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `Cambio` não tem nenhum campo de instância
- [ ] O número `5.2` aparece uma única vez no código
- [ ] `ProdutoImportado` chama `Cambio.paraReais(...)` em vez de repetir a conta
- [ ] Não existe `new Cambio()` em lugar nenhum

## Dica

Se o `tsc` reclamar que o construtor é privado (`TS2673`), é a proteção funcionando. Os métodos `static` são chamados pelo nome da classe.

---

Gabarito: [gabaritos/modulo-07/ex01-conversor-de-moeda/](../../gabaritos/modulo-07/ex01-conversor-de-moeda/), depois de tentar, não antes.
