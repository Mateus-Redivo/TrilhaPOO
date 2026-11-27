# Gabarito — Verificação vs. execução

## O que aconteceu com cada um

| | ProgramaF | ProgramaG |
| --- | --- | --- |
| O `tsc` reclamou? | **Não**: ficou em silêncio | Sim: `TS1005: ')' expected.` em `(3,1)` |
| O que apareceu ao executar com `node` | `Calculando a media da turma...`, depois a mensagem do erro | Nada, nem a primeira linha: `SyntaxError [ERR_INVALID_TYPESCRIPT_SYNTAX]` |
| Tipo do erro | `TypeError: Cannot read properties of undefined (reading 'toFixed')`, na linha 4 | Erro de sintaxe |
| Quando aconteceu | Durante a EXECUÇÃO (o Node já estava rodando o programa) | ANTES de executar (o arquivo foi recusado inteiro) |

## As perguntas que amarram o exercício

**1. Por que um mostra parte da saída e o outro não?**

`ProgramaF` mostra parte da saída porque o **arquivo é sintaticamente válido**: o `node` apaga os tipos e começa a executar o código, linha por linha, de cima para baixo. O `console.log` da linha 1 já rodou e já imprimiu na tela quando o Node chega na linha 4 e o programa quebra. Tudo que rodou ANTES da linha que quebrou já aconteceu de verdade.

`ProgramaG` não mostra nada porque o arquivo **nunca chegou a ser entendido**. O `node` precisa ler o arquivo inteiro antes de executar qualquer coisa, e, como a linha 2 está com a abertura de parêntese sem fechamento, ele recusa o arquivo todo. Não importa que a linha `"Iniciando o programa..."` esteja perfeita: o arquivo inteiro é rejeitado de uma vez.

Resumo da regra: **erro de sintaxe impede qualquer execução; erro de execução só impede o que vem DEPOIS da linha que quebrou.**

**2. Por que o `tsc` não viu o problema do `ProgramaF`?**

O `tsc` conhece os **tipos**: ele sabe que `notas` é uma lista de números (`number[]`) e que `notas[0]` seria, nesse caso, um número, então `.toFixed(1)` parece perfeitamente válido. O que ele **não pode saber** é que, na hora de rodar, a lista estará **vazia**, ou seja, que `notas[0]` não existe e vale `undefined`. Valores só existem durante a execução. Tipos descrevem o que se espera; só rodando o programa descobrimos o que de fato aconteceu. É por isso que o `tsc` não substitui os testes, e por isso é tão importante ler as mensagens de erro de execução também.

## Programas corrigidos

### ProgramaF.ts

```ts
console.log("Calculando a media da turma...");
const notas: number[] = [8.5];
const primeiraNota = notas[0];
console.log("Primeira nota: " + primeiraNota.toFixed(1));
```

### ProgramaG.ts

```ts
console.log("Iniciando o programa...");
console.log("Processando dados...");
```
