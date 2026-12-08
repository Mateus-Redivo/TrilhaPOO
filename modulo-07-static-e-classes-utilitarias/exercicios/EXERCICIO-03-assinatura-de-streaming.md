# Exercício 03 — Assinatura de streaming (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h | `as const`, guarda de tipo, valores padrão que usam outros valores, contador `static` |

## Objetivo

Criar assinaturas de vários jeitos com **um construtor só**, sem repetir nenhum valor padrão, e proteger um conjunto fechado de planos contra textos que vêm de fora.

## Requisitos

### Planos (pasta `types/`, arquivo `Plano.ts`)

- Objeto `PLANO` com `as const`: `BASICO: "Basico"`, `PADRAO: "Padrao"` e `PREMIUM: "Premium"`.
- Tipo `Plano` com os valores do objeto.

### Classe ValidacoesAssinatura (pasta `util/`)

- `static planoValido(texto: string): texto is Plano`: `true` só para os três planos.
- `static precoPadraoDoPlano(plano: string): number`: `19.9` para o Básico, `44.9` para o Premium e `29.9` para o Padrão ou qualquer outro texto.
- `private constructor`.

### Classe Assinatura (pasta `model/`)

Membros da classe:

- `static readonly DIAS_TESTE_PADRAO: number = 7`
- Um contador `private static`, consultado por `static get totalCriadas()`.

Campos:

- `_plano` (`Plano`), valor de partida `PLANO.PADRAO`
- `_precoMensal` (`number`)
- `_diasTesteGratis` (`number`)

Construtor, com três parâmetros opcionais:

- `plano: string`, com padrão `PLANO.PADRAO`. É `string` porque o valor pode vir de fora.
- `precoMensal`, com padrão igual ao preço do plano recebido.
- `diasTesteGratis`, com padrão igual a `DIAS_TESTE_PADRAO`.

Plano inválido: avise e fique com o Padrão. O preço e os dias recebidos são respeitados.

Método:

- `toString()`, com o preço em 2 casas decimais.

### Programa TesteAssinatura (pasta `app/`)

1. Crie uma Premium com preço 39.9 e 14 dias, e exiba.
2. Crie uma Básica informando só o plano, e exiba.
3. Crie uma sem informar nada, e exiba.
4. Crie `new Assinatura("Vip", 99, 30)` e exiba.
5. Imprima o total de assinaturas criadas.

## Estrutura de pastas

```text
minhas-solucoes/modulo-07/ex03/
  types/
    Plano.ts
  util/
    ValidacoesAssinatura.ts
  model/
    Assinatura.ts
  app/
    TesteAssinatura.ts
```

## Exemplo de saída

```text
Assinatura [plano=Premium, precoMensal=39.90, diasTesteGratis=14]
Assinatura [plano=Basico, precoMensal=19.90, diasTesteGratis=7]
Assinatura [plano=Padrao, precoMensal=29.90, diasTesteGratis=7]
Erro: plano "Vip" invalido, usando Padrao.
Assinatura [plano=Padrao, precoMensal=99.00, diasTesteGratis=30]
Assinaturas criadas: 4
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A classe tem um único `constructor`
- [ ] O número `7` aparece uma única vez no código
- [ ] `_plano` é do tipo `Plano`, e só recebe o texto depois da guarda de tipo
- [ ] Com plano inválido, o preço e os dias informados continuam valendo

## Dica

O valor padrão de um parâmetro pode usar um parâmetro que veio **antes** dele (módulo 04), e pode ser o resultado de um método `static`.

---

Gabarito: [gabaritos/modulo-07/ex03-assinatura-de-streaming/](../../gabaritos/modulo-07/ex03-assinatura-de-streaming/), depois de tentar, não antes.
