# Revisão 3 — A programação do dia (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | classe abstrata, `interface`, objeto que recebe um contrato, comparação por chave, `Map` |

## Objetivo

Juntar herança, contrato e comparação, deixando a regra de desconto em um objeto que cada atividade carrega.

## Requisitos

### Interface Promocao (pasta `types/`)

- `precoDeTerca(preco: number): number`.

### Promoções (pasta `model/`)

- `MetadeDoPreco`, `AbatimentoFixo` (recebe o valor no construtor) e `SemPromocao`.

### Classe abstrata Atividade (pasta `model/`)

- `readonly titulo`, `readonly horario` e uma `Promocao` privada, recebida no construtor.
- `abstract preco(): number`
- `precoDeTerca()`: pede a conta à promoção.
- `get chave`: título e horário juntos.

### Subclasses

- `Oficina`: preço 30, metade na terça.
- `Palestra`: preço 15, menos 5 na terça.
- `Vernissage`: preço 50, sem promoção.

### Classe Programacao (pasta `model/`)

- Um `Map` pela chave. `adicionar` recusa chave repetida.
- `imprimir()`: horário, título, preço normal e de terça.

### Programa TesteProgramacao (pasta `app/`)

Adicione uma de cada, tente repetir o título e o horário da oficina com uma palestra e imprima.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/reuso-e-contratos/ex03/
  types/
    Promocao.ts
  model/
    MetadeDoPreco.ts
    AbatimentoFixo.ts
    SemPromocao.ts
    Atividade.ts
    Oficina.ts
    Palestra.ts
    Vernissage.ts
    Programacao.ts
  app/
    TesteProgramacao.ts
```

## Exemplo de saída

```text
Repetida entrou: false
10h Gravura: R$ 30 | terca R$ 15
14h Restauro: R$ 15 | terca R$ 10
19h Cais: R$ 50 | terca R$ 50
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A atividade repetida é recusada mesmo sendo de outro tipo
- [ ] `Programacao` não conhece as subclasses nem as promoções
- [ ] Não há `instanceof` nem `switch` para descobrir o desconto

## Dica

Cada subclasse escolhe a sua promoção na chamada de `super`.

---

Gabarito: [ex03-programacao-do-dia](../../gabaritos/revisoes/reuso-e-contratos/ex03-programacao-do-dia/), depois de tentar, não antes.

Pré-requisito: [Módulo 14 — Interfaces](../../modulo-14-interfaces/).
