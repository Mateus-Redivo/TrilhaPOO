# Exercício 02 — Decifrando erros (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 30 min | leitura de mensagem de erro do `tsc`, depuração |

## Objetivo

Ler cinco mensagens de erro apontadas pelo `tsc` e consertar os programas que as produziram. É a habilidade mais útil da primeira semana, e a que ninguém ensina de propósito.

## Como fazer

Trabalhe em **um programa por vez**, dentro de `minhas-solucoes/modulo-00/`. O `tsc` verifica o projeto inteiro e, enquanto algum arquivo tiver um erro de **sintaxe**, ele mostra só os erros de sintaxe: os erros de tipo dos outros arquivos ficam escondidos até a sintaxe ser consertada. Por isso, deixe apenas um programa quebrado de cada vez. Para cada programa abaixo:

1. **Antes de rodar**, leia o código e escreva o que você acha que vai acontecer.
2. Copie para um arquivo com o nome indicado e rode `npx tsc --noEmit` na raiz do repositório.
3. Anote: **qual linha** (e coluna) o `tsc` apontou e **qual foi a mensagem** (o código `TSxxxx` e o texto).
4. Rode também `node minhas-solucoes/modulo-00/ProgramaX.ts` e anote o que aconteceu.
5. Conserte e verifique de novo, até o `tsc` ficar em silêncio.

Entregue um arquivo `decifrando_erros.md` (ou o formato que o professor pedir) com as cinco respostas, e os cinco programas corrigidos.

> O `tsc` mostra a posição assim: `ProgramaA.ts(2,1)` significa **linha 2, coluna 1**.

---

## Programa A (`ProgramaA.ts`)

```ts
console.log("Bem-vindo ao sistema"
console.log("Digite seus dados");
```

## Programa B (`ProgramaB.ts`)

```ts
const nome: string = "Marcos";
consol.log("Ola, " + nome);
```

## Programa C (`ProgramaC.ts`)

```ts
console.log("Calculando o total da compra);
console.log("Total: 150");
```

## Programa D (`ProgramaD.ts`)

```ts
function exibirLinhas(): void {
    console.log("Linha 1");
    console.log("Linha 2");
    console.log("Linha 3");

exibirLinhas();
```

## Programa E (`ProgramaE.ts`)

```ts
const idade: number = "vinte e cinco";
console.log("Idade: " + idade);
```

---

## Para cada um, responda

| Pergunta | O que você deve anotar |
| --- | --- |
| Que linha o `tsc` apontou? | os números dentro dos parênteses, logo depois de `.ts` |
| Qual a mensagem de erro? | o código `TSxxxx` e a primeira mensagem, resumida com suas palavras |
| O que o `node` fez? | executou tudo, executou até quebrar, ou nem começou? |
| Como consertar? | a linha corrigida |

## As perguntas que amarram o exercício

1. Em **dois** desses cinco programas, a linha que o `tsc` aponta **não é** a linha onde você realmente cometeu o erro: o verificador só percebe que algo está errado depois, ao encontrar o próximo trecho de código (ou o fim do arquivo) sem achar o que esperava. **Quais programas são esses? Por que o `tsc` só "percebe" tão tarde?**
2. Em **um** dos cinco programas, o `node` executa o código normalmente, mesmo com o `tsc` reclamando. **Qual é? Por que o `node` não se importa?**

## Critérios de aceitação

- [ ] As cinco previsões foram escritas **antes** de rodar
- [ ] As cinco mensagens do `tsc` estão identificadas corretamente (linha, coluna e código do erro)
- [ ] As explicações estão com suas próprias palavras, não copiadas da mensagem
- [ ] Os cinco programas corrigidos passam no `npx tsc --noEmit` e executam sem erro
- [ ] As duas perguntas finais estão respondidas com a observação que as comprova

## Dica

Sobre o Programa E: repare que o erro dele não é de digitação: o código está "bem escrito", mas guarda um texto onde o tipo declarado (`number`) exige um número. É o tipo de erro que só existe porque você **declarou um tipo**, e que só o `tsc` consegue ver.

---

Gabarito: [gabaritos/modulo-00/ex02-decifrando-erros/](../../gabaritos/modulo-00/ex02-decifrando-erros/), depois de tentar, não antes.
