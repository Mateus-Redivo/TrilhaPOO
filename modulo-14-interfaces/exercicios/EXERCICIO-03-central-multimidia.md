# Exercício 03 — Central multimídia (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h30 | interface que estende interfaces, constante exportada |

## Objetivo

Combinar três capacidades numa classe e justificar por que interface foi a ferramenta certa.

## Requisitos

### Pasta `types/`

- `Reproduzivel`: `tocar()` e `pausar()`. No mesmo arquivo, `export const VOLUME_MAXIMO = 100`.
- `Gravavel`: `gravar(conteudo)`.
- `Compartilhavel`: `compartilhar(destino)`.
- `Estudio`: estende `Reproduzivel` e `Gravavel`.

### Pasta `model/`

- `CaixaDeSom` cumpre `Reproduzivel`.
- `Microfone` cumpre `Gravavel`.
- `Smartphone` cumpre `Estudio` e `Compartilhavel`.

Ao tocar, mostre o volume máximo. Escreva um comentário explicando por que não há classe abstrata aqui.

### Programa TesteCentral (pasta `app/`)

1. Toque tudo o que é `Reproduzivel`.
2. Grave `nota de voz` em tudo o que é `Gravavel`.
3. Compartilhe pelo smartphone com `grupo da familia`.

## Estrutura de pastas

```text
minhas-solucoes/modulo-14/ex03/
  types/
    Reproduzivel.ts
    Gravavel.ts
    Compartilhavel.ts
    Estudio.ts
  model/
    CaixaDeSom.ts
    Microfone.ts
    Smartphone.ts
  app/
    TesteCentral.ts
```

## Exemplo de saída

```text
--- Reproduzivel ---
Caixa JBL tocando (volume maximo: 100)
Galaxy S24 tocando (volume maximo: 100)

--- Gravavel ---
Microfone de estudio gravando: nota de voz
Galaxy S24 gravando: nota de voz

--- Compartilhavel ---
Galaxy S24 compartilhando com grupo da familia
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O número 100 aparece uma única vez
- [ ] Os laços usam só tipos de interface

## Dica

Um mesmo `import` traz o valor e o tipo: `import { VOLUME_MAXIMO, type Reproduzivel } from "..."`.

## Para pensar (traga para a aula)

Se as três capacidades fossem classes abstratas, `Smartphone` conseguiria estender todas?

---

Gabarito: [gabaritos/modulo-14/ex03-central-multimidia/](../../gabaritos/modulo-14/ex03-central-multimidia/), depois de tentar, não antes.
