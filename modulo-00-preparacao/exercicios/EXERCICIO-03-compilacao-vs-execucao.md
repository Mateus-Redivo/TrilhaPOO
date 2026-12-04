# Exercício 03 — Verificação vs. execução (desafio)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 3 de 3 | 30 min | erro de sintaxe × erro de execução, leitura de mensagem de erro do Node |

## Objetivo

Você já viu erros que o `tsc` aponta (módulo 00 e exercício 02). Agora você vai ver um tipo diferente: um programa que **passa limpo pelo `tsc`** e só quebra quando está **rodando**, e outro que **nem chega a começar** a rodar. Entender a diferença entre as duas fases é a base de qualquer depuração daqui pra frente.

## Os dois programas

### ProgramaF.ts

```ts
console.log("Calculando a media da turma...");
const notas: number[] = [];
const primeiraNota = notas[0];
console.log("Primeira nota: " + primeiraNota.toFixed(1));
```

### ProgramaG.ts

```ts
console.log("Iniciando o programa...")
console.log("Processando dados..."
```

## O que fazer

1. Copie os dois para arquivos com esses nomes, em `minhas-solucoes/modulo-00/` (um de cada vez, o `tsc` verifica a pasta inteira).
2. Para cada um: primeiro rode `npx tsc --noEmit`, depois `node minhas-solucoes/modulo-00/ProgramaX.ts`.
3. Anote, para cada programa:
   - O `tsc` reclamou ou ficou em silêncio?
   - O que apareceu na tela quando você executou com o `node` (nada, tudo, ou só uma parte)?
   - Se deu erro, em que momento ele aconteceu: antes de executar (sintaxe) ou durante a execução?
4. Conserte os dois (o `ProgramaF` precisa de uma lista que realmente tenha uma nota; o `ProgramaG` tem um erro de sintaxe) e confirme que os dois rodam do início ao fim.

## As perguntas que amarram o exercício

1. O `ProgramaF` imprime `"Calculando a media da turma..."` antes de quebrar. O `ProgramaG` **não imprime nada**, nem `"Iniciando o programa..."`, mesmo essa linha não tendo nada de errado nela. **Por que um mostra parte da saída antes de falhar, e o outro não mostra nada?**
2. O `ProgramaF` **passa** pelo `tsc` sem nenhuma reclamação e mesmo assim quebra. **Por que o `tsc` não viu o problema?** (Pense no que ele sabe sobre a lista `notas` e no que ele **não** pode saber.)

## Critérios de aceitação

- [ ] Identificou corretamente que `ProgramaF` falha ao EXECUTAR e `ProgramaG` falha antes, por erro de SINTAXE
- [ ] Leu a mensagem do `ProgramaF` e identificou o tipo do erro (`TypeError`) e a linha
- [ ] Os dois programas corrigidos passam no `tsc` e executam do início ao fim
- [ ] A pergunta 1 está respondida citando a diferença entre as duas situações (um arquivo com erro de sintaxe é recusado INTEIRO antes de qualquer linha rodar)
- [ ] A pergunta 2 está respondida distinguindo o que o `tsc` sabe (os tipos) do que só existe durante a execução (os valores)

## Dica

Se `ProgramaG` não tivesse o erro de sintaxe, ele rodaria até o fim sem problema: o erro dele é só de digitação, não de lógica. É justamente por isso que ele nunca chega a rodar: o arquivo inteiro precisa ser entendido antes de a primeira linha executar.

Curiosidade: em JavaScript/TypeScript, `50 / 0` **não** dá erro: o resultado é `Infinity`. Por isso o exemplo do `ProgramaF` usa uma lista vazia em vez de uma divisão por zero.

---

Gabarito: [gabaritos/modulo-00/ex03-compilacao-vs-execucao/](../../gabaritos/modulo-00/ex03-compilacao-vs-execucao/), depois de tentar, não antes.
