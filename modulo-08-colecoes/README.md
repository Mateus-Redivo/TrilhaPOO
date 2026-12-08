# Módulo 08 — Coleções

Até agora você criou dois ou três objetos "na mão", cada um na sua variável. Um sistema real guarda **muitos** objetos, sem saber de antemão quantos serão. Este módulo mostra como guardar, percorrer, buscar e filtrar, que é a base de qualquer cadastro.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Guardar objetos numa lista tipada e percorrê-la com `for...of`
- [ ] Buscar e filtrar com `find` e `filter`, tratando o `undefined`
- [ ] Proteger uma lista que pertence a uma classe
- [ ] Escolher entre lista, `Map` e `Set`

## Pré-requisitos

[Módulo 07](../modulo-07-static-e-classes-utilitarias/) concluído. Listas apareceram no [módulo 01](../modulo-01-tipos/).

## Conceito

### A lista tipada

A lista é como uma fila de prateleiras numeradas, que cresce quando precisa. O tipo diz o que cabe nela:

```ts
const alunos: Aluno[] = [];            // Só aceita Aluno
alunos.push(new Aluno("Ana", 25, PLANO.BASICO));

alunos[0];          // Primeiro (o índice começa em 0)
alunos.at(-1);      // Último
alunos.length;      // Quantos tem
alunos.splice(0, 1); // A partir da posição 0, remove 1

for (const aluno of alunos) {
    console.log(`${aluno}`);
}
```

`Aluno[]` também se escreve `Array<Aluno>`. O que vai entre `<` e `>` é um **parâmetro de tipo** (generics): ele diz de que é a coleção.

> **Novidade do JavaScript 2022:** `at` aceita posição negativa, contada do fim. `alunos.at(-1)` substitui `alunos[alunos.length - 1]`.

### Posição que não existe

Pedir uma posição fora da lista **não** dá erro: devolve `undefined`. E atenção ao tipo:

```ts
const x = alunos[10];      // O tsc acha que é Aluno, mas é undefined
const y = alunos.at(10);   // O tsc sabe: Aluno | undefined
```

Com `at`, o `tsc` obriga você a conferir antes de usar. Com colchetes, o erro só aparece na execução.

### Buscar, filtrar e transformar

Estes métodos recebem uma **função** que é aplicada a cada item. A forma curta `(aluno) => aluno.idade >= 18` se chama **função de seta**: à esquerda o parâmetro, à direita o que ela devolve.

```ts
alunos.find((a) => a.nome === "Ana");        // Aluno | undefined (o primeiro que servir)
alunos.findIndex((a) => a.nome === "Ana");   // Posição, ou -1
alunos.filter((a) => a.idade >= 18);         // Lista NOVA com os que servem
alunos.map((a) => a.nome);                   // Lista NOVA transformada: string[]
```

`find` pode não achar, e o tipo avisa:

```ts
const achado = alunos.find((a) => a.nome === "Zeca");
if (achado !== undefined) {
    console.log(achado.nome);   // Aqui o tsc já sabe que é um Aluno
}
```

### A lista dentro da classe

Se a classe entrega a própria lista, qualquer um faz `push` por fora e as regras dela deixam de valer. O tipo `readonly Aluno[]` entrega a lista só para leitura:

```ts
export class Academia {
    private _alunos: Aluno[] = [];

    get alunos(): readonly Aluno[] {
        return this._alunos;      // De fora: pode percorrer, não pode alterar
    }
}
```

Como todo `readonly`, é uma conferência do `tsc`. Para entregar uma cópia de verdade, devolva `[...this._alunos]`: os três pontos espalham os itens numa lista nova. A cópia é da lista, não dos objetos: os alunos continuam sendo os mesmos.

### Map e Set

| Coleção | Guarda | Use quando |
| --- | --- | --- |
| `Aluno[]` | Itens em ordem, pode repetir | Percorrer, ordenar, acessar por posição |
| `Map<string, Aluno>` | Pares chave e valor | Buscar por uma chave (matrícula, título) |
| `Set<string>` | Valores sem repetição | Saber o que existe, sem duplicar |

```ts
const presencas = new Map<string, number>();
presencas.set("Ana", 12);
presencas.get("Ana");              // 12
presencas.get("Zeca") ?? 0;        // get devolve number | undefined
presencas.has("Ana");              // true

const planos = new Set<string>();
planos.add("Basico");
planos.add("Basico");              // Ignorado: já existe
planos.size;                       // 1
```

Note que a quantidade é `length` na lista e `size` no `Map` e no `Set`.

> **Novidade do JavaScript 2023:** `toSorted` e `toReversed` devolvem uma lista nova, sem mexer na original. Os antigos `sort` e `reverse` alteram a própria lista.
>
> ```ts
> const porIdade = alunos.toSorted((a, b) => a.idade - b.idade);
> ```

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [types/Plano.ts](exemplo/types/Plano.ts): os planos, com `as const`.
- [model/Aluno.ts](exemplo/model/Aluno.ts): campos `readonly`, definidos uma vez.
- [model/Academia.ts](exemplo/model/Academia.ts): a classe dona da lista.
- [app/TesteColecoes.ts](exemplo/app/TesteColecoes.ts): percorre, busca, filtra, remove e usa `Set` e `Map`.

```bash
npx tsc --noEmit
node modulo-08-colecoes/exemplo/app/TesteColecoes.ts
```

Roteiro de leitura:

1. Em `Academia.ts`, veja quais métodos alteram a lista e quais só consultam.
2. Preveja a saída da linha "Posicao 10" antes de rodar.
3. Acompanhe quantos alunos existem depois de cada remoção.
4. Experimente: apague o `readonly` de `get alunos()` e faça `academia.alunos.push(...)` no programa.

### Experimente quebrar

| Sabotagem | O que acontece |
| --- | --- |
| Escrever `academia.alunos.push(...)` | `TS2339: Property 'push' does not exist on type 'readonly Aluno[]'.` |
| Matricular um texto: `academia.matricular("Ana")` | `TS2345: Argument of type 'string' is not assignable to parameter of type 'Aluno'.` |
| Usar o resultado de `find` sem conferir | `TS2532: Object is possibly 'undefined'.` |
| Criar um aluno com o plano `"Gold"` | `TS2345: Argument of type '"Gold"' is not assignable to parameter of type 'Plano'.` |
| Mudar um campo `readonly`: `aluno.nome = "Bia"` | `TS2540: Cannot assign to 'nome' because it is a read-only property.` |

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-08/exNN/`.

1. [EXERCICIO-01-playlist.md](exercicios/EXERCICIO-01-playlist.md) (fixação): uma lista de músicas com duração total.
2. [EXERCICIO-02-turma.md](exercicios/EXERCICIO-02-turma.md) (aplicação): busca, cálculo e filtro.
3. [EXERCICIO-03-estoque-de-jogos.md](exercicios/EXERCICIO-03-estoque-de-jogos.md) (desafio): `Map` por título e dois tipos de "não deu certo".

## Auto-avaliação

- [ ] Sei criar, preencher e percorrer uma lista sem consultar o exemplo
- [ ] Sei por que `find` devolve `Aluno | undefined`
- [ ] Sei impedir que alterem de fora a lista de uma classe
- [ ] Sei dizer quando `Map` é melhor que lista

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| `TypeError: Cannot read properties of undefined` | Acessou uma posição que não existe com `[i]`, e o `tsc` não avisou |
| Usar o resultado de `find` sem conferir | O item pode não ter sido achado, e o `tsc` recusa |
| Devolver a lista interna sem `readonly` | Qualquer um altera os dados por fora da classe |
| Remover itens dentro de um `for...of` da mesma lista | As posições andam e algum item é pulado. Use `filter` para montar a lista nova |
| Usar `.length` num `Map` ou `Set` | Neles a quantidade é `.size` |

---

Anterior: [Módulo 07 — static e classes utilitárias](../modulo-07-static-e-classes-utilitarias/) | Próximo: [Módulo 09 — Entrada de dados e menus](../modulo-09-entrada-e-menus/)
