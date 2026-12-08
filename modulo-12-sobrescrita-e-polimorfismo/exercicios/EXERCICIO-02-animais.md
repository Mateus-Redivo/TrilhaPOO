# Exercício 02 — Animais (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | sobrescrita, valor padrão, ligação dinâmica pelo `this` |

## Objetivo

Escrever o formato da mensagem uma vez só, na mãe, e deixar cada filha trocar apenas o som.

## Requisitos

### Classe Animal (pasta `model/`)

- `readonly nome` e `readonly idade`.
- `som(): string`: devolve um som genérico.
- `emitirSom(vezes = 1)`: imprime `"[nome] diz: [som]"` a quantidade pedida.
- `exibirInfo()`.

### Classes Cachorro, Gato e Passaro (pasta `model/`)

- Sobrescrevem `som()`.
- **Não** sobrescrevem `emitirSom`.
- `Passaro` recebe também `voa: boolean` e acrescenta isso em `exibirInfo()`.

### Programa TesteAnimais (pasta `app/`)

1. Num cachorro, chame `emitirSom()` e `emitirSom(3)`.
2. Monte um `Animal[]` com os três tipos e chame `emitirSom()` num laço.
3. Num comentário, explique como o som certo foi encontrado.
4. Exiba as informações de todos.

## Estrutura de pastas

```text
minhas-solucoes/modulo-12/ex02/
  model/
    Animal.ts
    Cachorro.ts
    Gato.ts
    Passaro.ts
  app/
    TesteAnimais.ts
```

## Exemplo de saída

```text
Rex diz: Au au!
Rex diz: Au au!
Rex diz: Au au!
Rex diz: Au au!

--- Lista polimorfica ---
Rex diz: Au au!
Mimi diz: Miau!
Bibi diz: Piu piu!

--- Informacoes ---
Nome: Rex, Idade: 3
Nome: Mimi, Idade: 2
Nome: Bibi, Idade: 1
Voa: sim
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O texto `diz:` aparece uma única vez no código
- [ ] Não há `instanceof` em lugar nenhum

## Dica

Dentro de `emitirSom`, chame `this.som()`.

---

Gabarito: [gabaritos/modulo-12/ex02-animais/](../../gabaritos/modulo-12/ex02-animais/), depois de tentar, não antes.
