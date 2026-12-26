# Revisão 1 — Os tipos de ingresso (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 1h | classe abstrata, herança, `super`, `@Override`, polimorfismo |

## Objetivo

Calcular o preço de ingressos diferentes sem nenhum `if` sobre o tipo.

## Requisitos

### Classe abstrata Ingresso (pacote `model`)

- Atributos privados: `filme` e `precoBase`, com getters.
- `calcularPreco()`: abstrato.
- `descricao()`: devolve o nome do tipo, `"Ingresso"` por padrão.
- `toString()`: descrição, filme e preço calculado.

### Subclasses (pacote `model`)

| Classe | Herda de | Preço | Descrição |
| --- | --- | --- | --- |
| `Inteira` | `Ingresso` | o preço base | `Inteira` |
| `Meia` | `Ingresso` | metade do base | `Meia` |
| `Vip` | `Inteira` | o preço da inteira mais 15 | a da superclasse seguida de ` VIP` |

### Classe TesteIngressos (pacote `app`)

Coloque um de cada em uma `List<Ingresso>`, com preço base 30, imprima todos e some os preços em um único laço.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/reuso-e-contratos/ex01/
  model/
    Ingresso.java
    Inteira.java
    Meia.java
    Vip.java
  app/
    TesteIngressos.java
```

## Exemplo de saída

```text
Inteira - O Farol - R$ 30.0
Meia - O Farol - R$ 15.0
Inteira VIP - O Farol - R$ 45.0
Total: R$ 90.0
```

## Critérios de aceitação

- [ ] `new Ingresso(...)` não compila
- [ ] `Vip` usa `super.calcularPreco()` e `super.descricao()`
- [ ] O laço não usa `instanceof` nem `switch`

## Dica

`toString()` pode ser escrito uma vez só, na classe abstrata, chamando os métodos que cada filha troca.

---

Gabarito: [ex01-tipos-de-ingresso](../../gabaritos/revisoes/reuso-e-contratos/ex01-tipos-de-ingresso/), depois de tentar, não antes.

Pré-requisito: [Módulo 13 — Interfaces](../../modulo-13-interfaces/).
