# Guia do Aluno

Este guia resolve a parte chata antes da parte divertida: deixar seu computador pronto para verificar e executar TypeScript, e ensinar o fluxo de trabalho que usaremos em todos os módulos.

## 1. Instalando o que é necessário

### Node.js

O Node.js executa o seu código. A trilha foi escrita pensando no **Node 26 (LTS)**; versões a partir da **22.18** também funcionam.

1. Baixe a versão **LTS** em [nodejs.org](https://nodejs.org/) e instale aceitando as opções padrão.
2. Confirme no terminal:

```bash
node -v
npm -v
```

Se os dois comandos mostrarem a versão, está tudo certo. Se aparecer "comando não encontrado", o Node não está no PATH: peça ajuda ao professor ou procure "adicionar Node ao PATH" para seu sistema.

### As dependências do repositório

Na **raiz do repositório** (a pasta que contém o arquivo `package.json`), rode uma vez:

```bash
npm install
```

Isso instala o TypeScript (o `tsc`). Você só repete se o professor avisar que algo mudou.

### Editor: VS Code

1. Instale o [Visual Studio Code](https://code.visualstudio.com/).
2. Abra a **pasta do repositório** (não um arquivo solto). O VS Code já entende TypeScript sozinho: os sublinhados vermelhos que aparecem são o `tsc` trabalhando em tempo real.

## 2. Como verificar e executar os exemplos

Todos os módulos seguem a mesma estrutura, então o processo é sempre igual. Sempre **na raiz do repositório**:

```bash
# 1) Verificar os tipos do projeto inteiro (silêncio = tudo certo)
npx tsc --noEmit

# 2) Executar um programa (exemplo do módulo 01)
node modulo-01-tipos/exemplo/app/TesteBoletim.ts
```

Regras gerais:

- Verifique **antes** de executar. O `node` não confere tipos (veja o [módulo 00](modulo-00-preparacao/)).
- Rode o `tsc` **sem** nome de arquivo (`npx tsc --noEmit`). Com nome de arquivo ele ignora o `tsconfig.json` e recusa.
- O programa executável (o que começa a execução) está sempre numa pasta `app/`.
- Os caminhos de `import` sempre terminam em `.ts`, e tipos são importados com `import type`.

Para conferir **tudo** de uma vez (tipos mais a execução de todos os exemplos e gabaritos), existe um atalho:

```bash
npm run verificar
```

## 3. Como escrever o código: a convenção do repositório

| Onde | Convenção | Por quê |
| --- | --- | --- |
| Comentários | **Com acento**, português correto | O comentário existe para ser lido por gente. Ele nunca vai para a tela |
| Mensagens de `console.log` | **Sem acento** | O texto vai para o terminal, e terminal é terreno traiçoeiro: dependendo do sistema, `"Olá"` pode aparecer como `OlÃ¡` |
| Nomes de classes e tipos | `PascalCase`, sem acento | `Pessoa`, `StatusPedido` |
| Nomes de variáveis, funções e métodos | `camelCase`, sem acento | `calcularMedia`, nunca `calcularMédia` |
| Arquivos | O mesmo nome do tipo ou classe que guardam (`Aluno.ts`); arquivos só de funções em `camelCase` (`boletim.ts`) | Fica fácil achar o que cada arquivo contém |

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

## 4. Como fazer os exercícios

1. Leia o enunciado em `modulo-XX/exercicios/`.
2. Crie uma pasta para a sua solução **fora** das pastas de exemplo, em `minhas-solucoes/modulo-XX/exNN/` na raiz do repositório (essa pasta é sua).
3. Siga a estrutura de pastas pedida no enunciado (geralmente `types/`, `model/`, `util/` e `app/`).
4. Rode `npx tsc --noEmit`, depois execute com `node` e compare a saída com o "Exemplo de saída" do enunciado.
5. Passe pelos "Critérios de aceitação" do enunciado, um por um.
6. Só depois disso, se quiser, compare com o [gabarito](gabaritos/).

## 5. Fluxo de estudo recomendado

```mermaid
flowchart LR
    A["Ler o README do módulo"] --> B["Executar o exemplo"]
    B --> C["Mexer no exemplo e quebrar coisas"]
    C --> D["Fazer os exercícios"]
    D --> E["Checklist de auto-avaliação"]
    E -->|"Tudo ok"| F["Próximo módulo"]
    E -->|"Travou em algo"| A
```

O passo C é sério: altere valores, remova um `readonly`, troque um tipo, veja o que o `tsc` reclama. Entender os erros é metade do aprendizado.

## 6. Onde pedir ajuda

- Releia a seção "Erros comuns" do módulo: provavelmente seu problema está lá.
- Consulte o [GLOSSARIO.md](GLOSSARIO.md) quando um termo não fizer sentido.
- Traga a dúvida para a aula: erro do `tsc` é assunto de aula, não motivo de vergonha.
