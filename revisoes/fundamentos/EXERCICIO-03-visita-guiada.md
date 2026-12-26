# Revisão 3 — A visita guiada (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 1h | tipos e classes juntos, união literal, objeto como atributo |

## Objetivo

Montar um objeto que usa outro, com os valores possíveis descritos em um tipo.

## Requisitos

### Tipo Idioma (pasta `types/`)

- `"portugues"`, `"ingles"` ou `"libras"`.

### Classes (pasta `model/`)

- `Guia`: `nome` e `idiomas` (lista de `Idioma`), com `fala(idioma): boolean`.
- `Visita`: `guia`, `horario`, `vagas`. O método `inscrever(idioma: Idioma, pessoas: number): string` devolve `"Inscricao feita"`, `"Guia nao atende nesse idioma"` ou `"Sem vagas"`, nessa ordem de verificação. `resumo()` devolve guia, horário e vagas.

### Programa TesteVisita (pasta `app/`)

1. Crie a guia Rosa, que fala português e libras, e uma visita às 14h com 5 vagas.
2. Inscreva: 2 pessoas em inglês, 4 em libras e 2 em português.
3. Imprima cada resposta e o resumo.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/fundamentos/ex03/
  types/
    Idioma.ts
  model/
    Guia.ts
    Visita.ts
  app/
    TesteVisita.ts
```

## Exemplo de saída

```text
Guia nao atende nesse idioma
Inscricao feita
Sem vagas
Rosa as 14h: 1 vaga(s)
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `Visita` pergunta ao `Guia` se ele atende o idioma, sem olhar a lista dele
- [ ] Um idioma fora do tipo, como `"latim"`, é recusado pelo `tsc`
- [ ] Uma inscrição recusada não consome vagas

## Dica

As listas têm o método `includes`, que responde se um valor está nelas.

---

Gabarito: [ex03-visita-guiada](../../gabaritos/revisoes/fundamentos/ex03-visita-guiada/), depois de tentar, não antes.

Pré-requisito: [Módulo 03 — Classes e objetos](../../modulo-03-classes-e-objetos/).
