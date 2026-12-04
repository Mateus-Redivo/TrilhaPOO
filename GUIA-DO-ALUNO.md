# Guia do Aluno

Este guia resolve a parte chata antes da parte divertida: deixar seu computador pronto para verificar e executar TypeScript, e ensinar o fluxo de trabalho que usaremos em todos os módulos.

## 1. O que instalar

| Programa | Para que serve | Versão |
| --- | --- | --- |
| Node.js | Executa o seu código | **26 (LTS)** recomendada. A partir da **22.18** também funciona |
| Visual Studio Code | Onde você escreve o código | A mais recente |
| Git (opcional) | Baixa o repositório e as atualizações | A mais recente |

O TypeScript (o `tsc`) não precisa ser baixado à parte: ele vem junto com as dependências do repositório (passo 3).

## 2. Instalação passo a passo: Node.js e VS Code

### Node.js

1. Baixe a versão **LTS** em [nodejs.org](https://nodejs.org/) e instale aceitando as opções padrão.
2. Abra um terminal **novo** e confirme:

```bash
node -v
npm -v
```

Se os dois comandos mostrarem um número de versão, está tudo certo. Se aparecer que o comando não foi reconhecido, o Node não está no PATH: feche e abra o terminal de novo e, se continuar, peça ajuda ao professor.

### Editor: VS Code

Instale o [Visual Studio Code](https://code.visualstudio.com/) aceitando as opções padrão. Ele já entende TypeScript sozinho, sem extensão nenhuma.

## 3. Instalação passo a passo: o repositório

1. Baixe o repositório. A versão TypeScript fica na branch `ts`. Com o Git:

```bash
git clone -b ts https://github.com/Mateus-Redivo/TrilhaPOO.git
```

   Sem o Git: na [página do repositório](https://github.com/Mateus-Redivo/TrilhaPOO/tree/ts), clique em **Code** e depois em **Download ZIP**, e extraia o arquivo numa pasta sua.

2. No VS Code, abra a **pasta do repositório** (não um arquivo solto).
3. Abra o terminal do VS Code (menu **Terminal**, opção **New Terminal**). Ele já começa na **raiz do repositório**, a pasta que contém o arquivo `package.json`.
4. Instale as dependências, uma vez só:

```bash
npm install
```

Isso instala o `tsc`. Você só repete se o professor avisar que algo mudou.

## 4. Como rodar os exemplos

Todos os módulos seguem a mesma estrutura, então o processo é sempre igual. Sempre **na raiz do repositório**:

```bash
npx tsc --noEmit
node modulo-00-preparacao/exemplo/app/OlaTurma.ts
```

O primeiro comando **verifica** os tipos do projeto inteiro. O segundo **executa** um programa.

Regras gerais:

- Verifique **antes** de executar. O `node` não confere tipos (veja o [módulo 00](modulo-00-preparacao/)).
- Rode o `tsc` **sem** nome de arquivo. Com nome de arquivo ele ignora o `tsconfig.json` e recusa.
- O programa executável (o que começa a execução) está numa pasta `app/`.
- Os caminhos de `import` sempre terminam em `.ts`, e tipos são importados com `import type`.

## 5. Como testar ou conferir o resultado

| O que você vê | O que significa |
| --- | --- |
| O `npx tsc --noEmit` não escreve nada | Nenhum erro de tipo ou de sintaxe |
| O `tsc` escreve linhas com `error TSxxxx` | Há algo para consertar. Comece pelo **primeiro** erro da lista |
| O `node` imprime o texto esperado | O programa fez o que devia. Compare com a sua previsão ou com o "Exemplo de saída" do exercício |
| O `node` mostra `SyntaxError` ou `TypeError` | O programa nem começou, ou quebrou no meio. A mensagem aponta o arquivo e a linha |

Para conferir **tudo** de uma vez (os tipos e a execução de todos os exemplos e gabaritos), existe um atalho:

```bash
npm run verificar
```

Quando está tudo bem, a última linha é `Tudo certo.`

## 6. Convenção do repositório

| Onde | Acento | Por quê |
| --- | --- | --- |
| Comentários | **Com acento**, português correto | O comentário existe para ser lido por gente. Ele nunca vai para a tela |
| Mensagens de `console.log` | **Sem acento** | O texto vai para o terminal, e dependendo do sistema `"Olá"` pode aparecer como `OlÃ¡` |
| Nomes de classes e tipos | Sem acento, em `PascalCase` | `Pessoa`, `StatusPedido` |
| Nomes de variáveis, funções e métodos | Sem acento, em `camelCase` | `calcularMedia`, nunca `calcularMédia` |
| Nomes de arquivos | Sem acento | O mesmo nome do tipo ou da classe que guardam (`Aluno.ts`). Arquivos só de funções em `camelCase` (`boletim.ts`) |

```ts
// Calcula a média de uma lista de notas. Lista vazia tem média 0.
export function calcularMedia(notas: number[]): number {
    if (notas.length === 0) {
        console.log("Aviso: nao ha notas para calcular a media.");
        return 0;
    }
    // ...
}
```

Parece um detalhe bobo, mas resolve um problema real: sem acento na string, **seu programa sai igual em qualquer computador do laboratório**, e você não perde meia aula caçando um erro que não é seu. Se quiser acentos nas mensagens (no seu projeto final, por exemplo), teste no terminal que você usa: no Windows Terminal e no terminal do VS Code, normalmente funciona.

## 7. Como fazer os exercícios

1. Leia o enunciado em `modulo-XX/exercicios/`.
2. Crie uma pasta para a sua solução **fora** das pastas de exemplo, em `minhas-solucoes/modulo-XX/exNN/` na raiz do repositório (essa pasta é sua).
3. Siga a estrutura de pastas pedida no enunciado (geralmente `types/`, `model/`, `util/` e `app/`).
4. Verifique com `npx tsc --noEmit`, execute com `node` e compare a saída com o "Exemplo de saída" do enunciado.
5. Passe pelos "Critérios de aceitação" do enunciado, um por um.
6. Só depois disso, se quiser, compare com o [gabarito](gabaritos/).

## 8. Fluxo de estudo recomendado

Repita este caminho em cada módulo:

```mermaid
flowchart LR
    A["Ler o README do módulo"] --> B["Rodar o exemplo"]
    B --> C["Verificar e conferir a saída"]
    C --> D["Mexer no exemplo e quebrar coisas"]
    D --> E["Fazer os exercícios"]
    E --> F["Checklist de auto-avaliação"]
    F -->|"Tudo ok"| G["Próximo módulo"]
    F -->|"Travou em algo"| A
```

O passo de quebrar coisas é sério: altere valores, remova um `readonly`, troque um tipo e veja o que o `tsc` reclama. Entender os erros é metade do aprendizado. Depois desfaça a sabotagem e confirme que tudo volta a funcionar.

## 9. Onde pedir ajuda

- Releia a seção "Erros comuns" do módulo: provavelmente seu problema está lá.
- Leia a primeira mensagem de erro com calma: ela diz o arquivo, a linha e o que o `tsc` esperava.
- Consulte o [Glossário](GLOSSARIO.md) quando um termo não fizer sentido.
- Traga a dúvida para a aula: erro do `tsc` é assunto de aula, não motivo de vergonha.
