# Módulo 00 — Preparação do ambiente

Antes de escrever a primeira classe, você precisa de um computador pronto para verificar e executar TypeScript. Este módulo é curto e prático: instalar, rodar o primeiro programa e entender o que acontece por baixo.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Instalar e verificar o Node.js no seu computador
- [ ] Instalar as dependências do repositório com `npm install`
- [ ] Executar um arquivo `.ts` com `node` e verificar o projeto com `tsc`
- [ ] Explicar a diferença entre **verificar** (`tsc`) e **executar** (`node`)

## Pré-requisitos

Nenhum. Este é o ponto de partida.

## Conceito

### Preparando a máquina

Siga o passo a passo completo de instalação no [Guia do aluno](../GUIA-DO-ALUNO.md). Volte aqui quando `node -v` e `npm -v` responderem no seu terminal e o `npm install` tiver terminado na raiz do repositório.

### Verificar e executar são coisas diferentes

Pense num texto que passa por um revisor e depois é lido em voz alta. O revisor aponta os erros antes, mas quem lê em voz alta lê o que estiver escrito, certo ou errado.

TypeScript é JavaScript com **tipos**. As versões atuais do Node.js conseguem executar um arquivo `.ts` diretamente: elas simplesmente **apagam os tipos** e rodam o JavaScript que sobra. O que o Node **não** faz é conferir se os tipos estão certos. Quem confere é outra ferramenta, o `tsc`. O diagrama mostra os dois caminhos que o mesmo arquivo percorre:

```mermaid
flowchart LR
    A["OlaTurma.ts<br>(código-fonte que você escreve)"] -->|"npx tsc --noEmit"| B["Verificação<br>(aponta erros de sintaxe e de tipo)"]
    A -->|"node OlaTurma.ts"| C["Node apaga os tipos<br>(sem conferir)"]
    C --> D["JavaScript executa<br>(motor V8)"]
```

- `tsc` é o **verificador**. Ele lê o projeto inteiro, confere a sintaxe e os tipos e aponta os erros **antes** de o programa rodar. Com a opção `--noEmit` ele não gera arquivo nenhum: só fala se algo está errado. As regras dele estão no arquivo `tsconfig.json` da raiz (modo `strict`).
- `node` é o **executor**. Ele apaga os tipos do seu `.ts` e roda o JavaScript resultante, em qualquer sistema operacional.

Um exemplo de linha que o `tsc` recusa e o `node` executa sem reclamar:

```ts
const ano: number = "2027";   // O tsc aponta o erro, o node nem percebe
console.log(ano);
```

> **Regra de ouro:** as duas etapas são independentes. Um **erro de tipo não impede o `node` de executar** o programa, porque o `node` não confere tipos. Por isso, o hábito certo é: **verifique (`tsc`) antes de executar (`node`)**. Os sublinhados vermelhos do VS Code são o `tsc` trabalhando em tempo real: leve-os a sério.

Essa é a ideia central do TypeScript: **os tipos existem só para você e para o `tsc`; na hora de executar, eles desaparecem.** O [módulo 01](../modulo-01-tipos/) é inteiro dedicado a eles.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [app/OlaTurma.ts](exemplo/app/OlaTurma.ts): o primeiro programa, com duas mensagens no terminal.

Verifique e execute, **na raiz do repositório**:

```bash
npx tsc --noEmit
node modulo-00-preparacao/exemplo/app/OlaTurma.ts
```

Roteiro de leitura:

1. Leia o arquivo. `console.log(...)` escreve uma linha no terminal. Em TypeScript não existe um método `main`: o Node executa o arquivo **de cima para baixo**.
2. Rode os dois comandos. Se o `tsc` não escreveu nada (silêncio significa que está tudo certo) e as duas mensagens apareceram, seu ambiente está pronto.
3. Agora crie a sua cópia: na raiz do repositório, crie a pasta `minhas-solucoes/modulo-00/` e, dentro dela, um arquivo `OlaTurma.ts` com o mesmo conteúdo. Digite, não copie, para começar a criar memória muscular.
4. Verifique de novo e execute a sua cópia com `node minhas-solucoes/modulo-00/OlaTurma.ts`.

Experimente: acrescente uma terceira mensagem na sua cópia e preveja a ordem das linhas antes de rodar.

Nos módulos seguintes você vai separar o código em arquivos de classes (`model/`) e um arquivo de entrada (`app/`), que é quem começa a execução.

### Experimente quebrar

Aprender a ler erros agora vai economizar horas depois. Faça cada sabotagem abaixo na sua cópia e, para **cada uma**, rode as duas ferramentas (`npx tsc --noEmit` e `node minhas-solucoes/modulo-00/OlaTurma.ts`) e anote qual delas reclamou:

1. Remova o `)` do final de um `console.log`.
2. Escreva `Console.log` com "C" maiúsculo.
3. Troque uma das mensagens por `const ano: number = "2027";` (um texto onde deveria haver um número).
4. Apague a aspa de fechamento de uma mensagem.
5. Remova o `;` do final de uma linha.

Desfaça tudo e confirme que volta a passar no `tsc`.

A surpresa fica por conta das sabotagens 3 e 5. A número 3 passa pelo `node` sem nenhuma reclamação (só o `tsc` percebe o erro de tipo). Já a número 5 não dá erro nenhum: em TypeScript o `;` no fim da linha é opcional na maioria dos casos. Neste repositório usamos sempre, por convenção.

## Exercícios

1. [EXERCICIO-01-cartao-de-visita.md](exercicios/EXERCICIO-01-cartao-de-visita.md) (fixação): seu primeiro programa do zero.
2. [EXERCICIO-02-decifrando-erros.md](exercicios/EXERCICIO-02-decifrando-erros.md) (aplicação): ler e consertar cinco erros apontados pelo `tsc`.
3. [EXERCICIO-03-compilacao-vs-execucao.md](exercicios/EXERCICIO-03-compilacao-vs-execucao.md) (desafio): distinguir erro de verificação de erro de execução.

## Auto-avaliação

Antes de ir ao módulo 01, confirme:

- [ ] Sei verificar o projeto (`tsc`) e executar um `.ts` (`node`) pelo terminal sem consultar nada
- [ ] Sei explicar o que o `tsc` faz, o que o `node` faz e por que um não substitui o outro
- [ ] Provoquei pelo menos dois erros de propósito e entendi as mensagens

## Erros comuns

| Sintoma | Causa provável |
| --- | --- |
| `'node' não é reconhecido...` ou `node: command not found` | Node.js não instalado ou fora do PATH |
| `Cannot find module ...` ao rodar `tsc` | Você não rodou `npm install` na raiz do repositório |
| `ERR_MODULE_NOT_FOUND` ou "arquivo não encontrado" | Caminho do arquivo errado, ou você está em outra pasta. Volte para a raiz com `cd` |
| `error TS5112: tsconfig.json is present but will not be loaded if files are specified on commandline` | Você escreveu `npx tsc --noEmit arquivo.ts`. Rode **sem** o nome do arquivo: `npx tsc --noEmit` |
| O `tsc` aponta erro e o `node` executa normalmente | É o esperado: o `node` não confere tipos. Corrija o erro apontado pelo `tsc` mesmo assim |
| `SyntaxError [ERR_INVALID_TYPESCRIPT_SYNTAX]` ao rodar `node` | Erro de sintaxe no arquivo: o `node` nem começa a executar. Rode o `tsc` para ver a linha e a coluna |

---

Próximo: [Módulo 01 — Tipos](../modulo-01-tipos/)
