# Exercício 01 — Playlist (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 45 min | lista tipada, `for...of`, índice, `at`, `splice` |

## Objetivo

Guardar vários objetos numa lista e percorrê-la para calcular uma informação sobre todos.

## Requisitos

### Classe Musica (pasta `model/`)

Campos: `_titulo` (`string`), `_artista` (`string`) e `_duracaoSegundos` (`number`).

Construtor: recebe os três valores.

Acessores e métodos:

- `get duracaoSegundos`.
- `static formatarDuracao(segundos: number): string`: devolve no formato `mm:ss`.
- `toString()`: título, artista entre parênteses e duração formatada.

### Programa TestePlaylist (pasta `app/`)

1. Crie uma `Musica[]` com cinco músicas (225, 250, 355, 150 e 200 segundos).
2. Imprima cada uma com `for...of`.
3. Some a duração total e mostre em `mm:ss`.
4. Mostre a primeira e a última pela posição.
5. Remova a música do meio e imprima a lista de novo.

## Estrutura de pastas

```text
minhas-solucoes/modulo-08/ex01/
  model/
    Musica.ts
  app/
    TestePlaylist.ts
```

## Exemplo de saída

```text
--- Playlist ---
Musica 1 (Coldplay) 03:45
Musica 2 (Adele) 04:10
Musica 3 (Queen) 05:55
Musica 4 (Beatles) 02:30
Musica 5 (Rihanna) 03:20

Duracao total: 19:40
Primeira: Musica 1 (Coldplay) 03:45
Ultima: Musica 5 (Rihanna) 03:20

--- Apos remover a musica do meio ---
Musica 1 (Coldplay) 03:45
Musica 2 (Adele) 04:10
Musica 4 (Beatles) 02:30
Musica 5 (Rihanna) 03:20
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] A lista é do tipo `Musica[]`
- [ ] A conversão para `mm:ss` existe num lugar só
- [ ] A última música é obtida sem escrever o número da posição

## Dica

Minutos é `Math.floor(total / 60)` e segundos é `total % 60`. Para completar com zero, use `String(valor).padStart(2, "0")`.

---

Gabarito: [gabaritos/modulo-08/ex01-playlist/](../../gabaritos/modulo-08/ex01-playlist/), depois de tentar, não antes.
