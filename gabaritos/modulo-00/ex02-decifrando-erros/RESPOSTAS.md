# Gabarito — Decifrando erros

| Programa | Posição apontada pelo `tsc` | Mensagem real do `tsc` | O que o `node` fez | Causa | Correção |
| --- | --- | --- | --- | --- | --- |
| A | `(2,1)` e `(2,33)` | `TS1005: ',' expected.` e `TS1005: ')' expected.` | Nem começou: `SyntaxError [ERR_INVALID_TYPESCRIPT_SYNTAX]`, apontando a linha 2 | Faltou o `)` que fecha o `console.log` da linha 1 | Adicionar `)` ao final da linha 1 |
| B | `(2,1)` | `TS2552: Cannot find name 'consol'. Did you mean 'console'?` | Executou e quebrou na linha 2 com `ReferenceError: consol is not defined` | `consol` não existe (é `console`, com erro de digitação) | Corrigir para `console.log(...)` |
| C | `(1,44)` (e mais dois erros em `(2,1)` e `(2,26)`) | `TS1002: Unterminated string literal.` | Nem começou: `SyntaxError [ERR_INVALID_TYPESCRIPT_SYNTAX]` | Faltou a aspa de fechamento depois de "compra" | Adicionar a aspa: `"Calculando o total da compra"` |
| D | `(7,1)` (depois da última linha com código) | `TS1005: '}' expected.` | Nem começou: `SyntaxError [ERR_INVALID_TYPESCRIPT_SYNTAX]: Expected '}', got '<eof>'` | Falta a chave `}` que fecha a função `exibirLinhas`; o verificador só descobre isso ao chegar no fim do arquivo sem achar o fechamento | Adicionar `}` depois do terceiro `console.log` |
| E | `(1,7)` | `TS2322: Type 'string' is not assignable to type 'number'.` | **Executou normalmente** e imprimiu `Idade: vinte e cinco` | `idade` foi declarada como `number`, mas recebeu um texto | Trocar por um número (`25`) ou mudar o tipo para `string`, conforme a intenção |

> O texto exato das mensagens do `node` pode variar entre versões. O que importa é o **tipo** do erro (`SyntaxError`, antes de executar qualquer linha, ou `ReferenceError`, durante a execução) e o fato de o programa ter começado ou não.

## As perguntas que amarram o exercício

**1. Os programas em que a linha apontada não é a linha do erro são o A e o D.**

No **A**, o erro está no fim da linha 1 (faltou o `)`), mas o verificador só percebe na linha 2: ao ler `console.log("Bem-vindo ao sistema"` ele esperava uma vírgula (mais um argumento) ou um `)`, e em vez disso encontrou o `console` da linha seguinte. O erro é detectado no **primeiro trecho que não faz sentido**, não no trecho que faltou.

No **D**, é o caso extremo: o verificador não sabe, ao ler o código, "faltou uma chave aqui". Ele só sabe que, ao terminar de ler o arquivo inteiro, ainda esperava encontrar mais alguma coisa (o `}` que fecharia a função) e não achou. Por isso o erro aparece **depois da última linha**, não na linha onde a chave deveria estar. Contar chaves (`{` sempre tem um `}` correspondente) é uma forma melhor de achar esse tipo de erro do que confiar cegamente no número da linha.

Aproveite o **C** para notar outra coisa: um único erro (a aspa que faltou) gerou **três** mensagens. Quando isso acontece, corrija o **primeiro** erro e rode de novo: os seguintes geralmente eram consequência dele.

**2. O programa em que o `node` executa mesmo assim é o E.**

O `node` apenas **apaga os tipos** (sem conferi-los) e executa o JavaScript que sobra. Em JavaScript puro, guardar um texto numa variável é perfeitamente válido, então o programa roda. Quem conhece a regra "`idade` é um `number`" é o `tsc`. Por isso a trilha insiste: **verifique com `tsc` antes de executar**.

## Programas corrigidos

### ProgramaA.ts

```ts
console.log("Bem-vindo ao sistema");
console.log("Digite seus dados");
```

### ProgramaB.ts

```ts
const nome: string = "Marcos";
console.log("Ola, " + nome);
```

### ProgramaC.ts

```ts
console.log("Calculando o total da compra");
console.log("Total: 150");
```

### ProgramaD.ts

```ts
function exibirLinhas(): void {
    console.log("Linha 1");
    console.log("Linha 2");
    console.log("Linha 3");
}

exibirLinhas();
```

### ProgramaE.ts

```ts
const idade: number = 25;
console.log("Idade: " + idade);
```
