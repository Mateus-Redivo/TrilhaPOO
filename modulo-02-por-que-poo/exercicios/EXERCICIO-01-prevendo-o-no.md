# Exercício 01 — Prevendo o que o procedural não impede (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 20 min | limites do estilo procedural, dados inválidos que o `tsc` não pega |

## Objetivo

Sentir na prática o problema que a versão procedural **bem escrita** (registros tipados + funções) ainda tem. Primeiro você prevê no papel, depois confere executando.

## O ponto de partida

Releia [exemplo/versao-procedural/util/imc.ts](../exemplo/versao-procedural/util/imc.ts) e [exemplo/versao-procedural/types/Pessoa.ts](../exemplo/versao-procedural/types/Pessoa.ts). Agora considere este programa:

```ts
import type { Pessoa } from "../../../../modulo-02-por-que-poo/exemplo/versao-procedural/types/Pessoa.ts";
import { descreverResultado } from "../../../../modulo-02-por-que-poo/exemplo/versao-procedural/util/imc.ts";

const duda: Pessoa = { nome: "Duda", peso: 70, altura: 1.75 };
const edu: Pessoa = { nome: "Edu", peso: 0, altura: 1.8 };
const fabi: Pessoa = { nome: "Fabi", peso: 60, altura: 0 };
const gil: Pessoa = { nome: "Gil", peso: 70, altura: 175 };

console.log(descreverResultado(duda));
console.log(descreverResultado(edu));
console.log(descreverResultado(fabi));
console.log(descreverResultado(gil));

gil.altura = 1.75;
console.log(descreverResultado(gil));
```

## O que fazer

**Parte 1: prever (sem executar).** Responda por escrito:

1. O `tsc --noEmit` vai reclamar de alguma linha deste programa? Por quê?
2. Escreva as cinco linhas que você acha que serão impressas. Se tiver dúvida numa conta, explique o que você acha que acontece.

**Parte 2: conferir.** Salve o programa em `minhas-solucoes/modulo-02/ex01/app/TesteRegistrosInvalidos.ts` (o caminho dos `import` já funciona a partir dessa pasta), verifique com `npx tsc --noEmit` e execute com `node`. Compare com a sua previsão.

**Parte 3: refletir.** Responda:

3. Gil digitou a altura em **centímetros** (`175`). Em que ponto do programa esse erro entrou, e quem poderia ter evitado?
4. Liste **três caminhos diferentes** pelos quais um dado inválido entra no programa procedural (pense em: criação, alteração depois de criado e unidade errada).
5. Imagine que você escreve uma função `criarPessoa(nome, peso, altura)` que recusa valores inválidos. Ela resolve o problema? Por que o literal `{ nome: "Zeca", peso: 80, altura: 0 }` continua sendo aceito pelo `tsc`?
6. Que característica de uma **classe** impediria o literal do item anterior? (Dica: pense em quem tem permissão de criar um objeto.)

## Critérios de aceitação

- [ ] A previsão da Parte 1 foi escrita **antes** de executar
- [ ] A resposta sobre o `tsc` reconhece que ele não vê problema nenhum e explica o motivo (os tipos só dizem que é `number`)
- [ ] Os três caminhos de entrada de dado inválido estão listados e são diferentes entre si
- [ ] A resposta sobre `criarPessoa` reconhece que ela só protege quem **escolhe** usá-la
- [ ] A resposta sobre classes menciona o construtor como único caminho para criar o objeto

## Dica

Na Parte 1, faça as contas à mão: o IMC é o peso dividido pela altura ao quadrado. Quando uma das contas parecer estranha, escreva o seu palpite mesmo assim e só depois execute.

---

Gabarito: [gabaritos/modulo-02/ex01-prevendo-o-no/](../../gabaritos/modulo-02/ex01-prevendo-o-no/), depois de tentar, não antes.
