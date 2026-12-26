# Módulo 16 — Refatoração

Você já conhece os conceitos de POO da trilha. Este módulo ensina uma habilidade diferente, e talvez a mais usada no trabalho: **melhorar um código existente sem mudar o que ele faz**. É aqui que a POO deixa de ser sintaxe e vira ferramenta de pensamento.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Reconhecer sinais de problema: repetição, variáveis numeradas, números soltos
- [ ] Extrair um trecho repetido para uma função ou método
- [ ] Extrair dados e comportamento para uma classe
- [ ] Usar o `tsc` como rede de segurança durante a mudança
- [ ] Refatorar em passos pequenos, conferindo a cada passo

## Pré-requisitos

[Módulo 15](../modulo-15-excecoes/) concluído.

## Conceito

### Refatorar não é reescrever

A regra é uma só: **o comportamento observável não muda**. Antes e depois, o programa imprime as mesmas coisas para as mesmas entradas. O que muda é a estrutura, e com ela o custo de manter o código amanhã.

### Os sinais de problema (code smells)

| Sinal | Como reconhecer |
| --- | --- |
| Código duplicado | O mesmo bloco copiado, com pequenas variações |
| Variáveis numeradas | `nome1`, `nome2`, `nome3`, pedindo para virar objetos numa lista |
| Arquivo que faz tudo | Lê, valida, calcula e imprime no mesmo lugar |
| Números mágicos | `if (media >= 6)`. O que é 6? |
| Nomes vagos | `x`, `aux`, `dados2`, `fazer()` |
| `any` | Um tipo que desliga a conferência justamente onde ela ajudaria |

```ts
// Antes: o que é 6?
if (media >= 6) { }

// Depois: o nome responde
if (media >= NOTA_DE_APROVACAO) { }
```

### O ciclo seguro

```mermaid
flowchart LR
    A["Rodar e guardar<br>a saida atual"] --> B["Uma melhoria<br>pequena"]
    B --> C["tsc e node"]
    C --> D{"Saida igual?"}
    D -->|"sim"| B
    D -->|"nao"| E["Desfazer e tentar<br>um passo menor"]
    E --> B
```

Para guardar a saída e comparar depois, no PowerShell:

```bash
node modulo-16-refatoracao/exemplo/antes/SistemaNotas.ts > antes.txt
node modulo-16-refatoracao/exemplo/depois/app/SistemaNotas.ts > depois.txt
```

Abra os dois arquivos lado a lado no editor, ou use o comando de comparação do seu terminal.

### O tsc como rede de segurança

Renomeie um método e o `tsc` aponta **todos** os lugares que ainda usam o nome antigo. Mude o tipo de um campo e ele mostra quem dependia do tipo anterior. No VS Code, a tecla F2 renomeia um símbolo no projeto inteiro. Isso só funciona onde há tipos: cada `any` é um buraco na rede.

O `tsc` confere os tipos, não o resultado. Trocar `+` por `-` passa sem reclamação, e por isso a comparação das saídas continua necessária.

### Uma tabela no lugar de uma escada

Quando uma escada de `if` apenas **escolhe um valor** conforme o texto, um `Record` resolve, e o `tsc` cobra uma entrada para cada opção:

```ts
type Plano = "basico" | "premium";

const MENSALIDADE: Record<Plano, number> = {
    basico: 79,
    premium: 129,
};
```

| A escada escolhe | Use |
| --- | --- |
| Um valor fixo | `Record` |
| Um comportamento diferente por tipo | Classes e polimorfismo |

## Exemplo guiado

A mesma aplicação em duas versões:

- [antes/SistemaNotas.ts](exemplo/antes/SistemaNotas.ts): três alunos, tudo solto, a regra copiada três vezes.
- [depois/model/Aluno.ts](exemplo/depois/model/Aluno.ts): os dados e as regras sobre eles.
- [depois/model/Turma.ts](exemplo/depois/model/Turma.ts): a lista e a média geral.
- [depois/app/SistemaNotas.ts](exemplo/depois/app/SistemaNotas.ts): só monta os objetos e delega.

```bash
npx tsc --noEmit
node modulo-16-refatoracao/exemplo/antes/SistemaNotas.ts
node modulo-16-refatoracao/exemplo/depois/app/SistemaNotas.ts
```

Roteiro de leitura, em três atos:

1. **Extrair uma função.** O bloco que decide a situação é igual nos três alunos:

   ```ts
   function situacao(media: number): string {
       if (media >= 6) return "Aprovado";
       if (media >= 4) return "Recuperacao";
       return "Reprovado";
   }
   ```

   A regra deixa de se repetir, mas os dados continuam soltos e numerados.

2. **Extrair uma classe.** Pergunte: quais dados andam juntos, e que comportamento pertence a eles? Nome e notas andam juntos; média e situação saem deles. Isso é a classe `Aluno`.

3. **Extrair outra.** A média da turma era uma conta no fim do arquivo. A responsabilidade é da `Turma`.

   ```mermaid
   classDiagram
       class Turma {
           -_alunos : Aluno[]
           +matricular(alunos)
           +media() number
       }
       class Aluno {
           +nome : string
           -_notas : number[]
           +media() number
           +situacao() Situacao
       }
       Turma o-- Aluno
   ```

### O teste do "e se mudar?"

| Mudança pedida | Antes | Depois |
| --- | --- | --- |
| A nota de aprovação vira 7 | Três lugares, e esquecer um é um bug | Uma constante |
| Entra um quarto aluno | Copiar quinze linhas e renumerar | Uma linha |
| Um aluno tem quatro notas | Reescrever a conta dele | Nada muda |

Experimente: mude a nota de aprovação para 7 nas duas versões e conte as linhas alteradas.

### Experimente quebrar

Cada linha abaixo simula um passo malfeito de refatoração:

| Sabotagem | O que acontece |
| --- | --- |
| Renomear `media()` e esquecer uma chamada antiga | `TS2339: Property 'calcularMedia' does not exist on type 'Aluno'.` |
| Comparar a situação com um texto que não existe | `TS2367: This comparison appears to be unintentional because the types 'Situacao' and '"Aprovada"' have no overlap.` |
| Acrescentar um plano e não preencher o `Record` | `TS2741: Property 'anual' is missing in type '{ basico: number; premium: number; }' but required in type 'Record<Plano, number>'.` |
| Passar um texto onde entrou uma nota | `TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.` |

## Exercícios

Cada exercício parte de um código que já funciona. Copie-o para `minhas-solucoes/modulo-16/exNN/` e refatore a cópia.

1. [EXERCICIO-01-recibo-de-compra.md](exercicios/EXERCICIO-01-recibo-de-compra.md) (fixação): só extração de função.
2. [EXERCICIO-02-refatorar-farmacia.md](exercicios/EXERCICIO-02-refatorar-farmacia.md) (aplicação): de variáveis soltas para uma classe.
3. [EXERCICIO-03-eliminando-a-escada-de-if.md](exercicios/EXERCICIO-03-eliminando-a-escada-de-if.md) (desafio): polimorfismo no lugar da escada.

## Auto-avaliação

- [ ] Sei apontar três sinais de problema num código
- [ ] Sei quando uma função basta e quando os dados pedem uma classe
- [ ] Comparei de verdade a saída antes e depois
- [ ] Sei o que o `tsc` garante numa refatoração e o que ele não garante

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| Refatorar e mudar o comportamento junto | Duas mudanças de uma vez: se quebrar, você não sabe qual foi |
| Começar sem rodar o original | Sem a saída guardada não há como saber se foi preservada |
| Funções que só repassam os mesmos parâmetros | Os dados pedem uma classe |
| Criar classe para tudo | Fragmentação. Comece pelo que os dados pedem |
| Calar o `tsc` com `any` ou `as` durante a mudança | A rede some justamente quando você precisa dela |

Este módulo fecha a fase Robustez. Antes de seguir, vale fazer a [revisão da fase](../revisoes/README.md), que mistura o que ela ensinou.

---

Anterior: [Módulo 15 — Exceções](../modulo-15-excecoes/) | Próximo: [Módulo 17 — Estudo de caso: banco](../modulo-17-estudo-de-caso-banco/)
