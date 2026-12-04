# Programação Orientada a Objetos com TypeScript

> **Branch `ts`: versão em TypeScript (em construção).** Esta é a trilha de POO reescrita para Node.js + TypeScript. Os módulos **00 a 06** já estão prontos; os demais ainda contêm o material original em Java e serão convertidos aos poucos, na ordem. A trilha em Java continua na branch `main`.

Bem-vindo! Este repositório é a trilha oficial da disciplina de POO. Ele foi organizado como uma **sequência de módulos**: cada módulo é uma aula autocontida, com teoria, exemplo comentado, exercícios e um checklist para você saber se está pronto para avançar.

A trilha ensina POO com **TypeScript**, executado direto pelo **Node.js** (versão LTS). Você vai trabalhar com uma regra simples em todos os módulos: **tipo primeiro**. Antes de escrever o código que faz o trabalho, você descreve os dados com tipos; só depois constrói as funções e as classes em cima deles.

Nunca programou antes? Comece pelo [Guia do aluno](GUIA-DO-ALUNO.md).

## Como estudar com este repositório

1. **Siga a ordem dos módulos.** Cada um assume que você concluiu o anterior.
2. Em cada módulo, **leia o README primeiro** (a teoria), depois **execute o código de `exemplo/`** e só então **faça os exercícios** de `exercicios/`.
3. Use o **checklist de auto-avaliação** no fim de cada módulo. Se algum item falhar, revise antes de seguir.
4. Só consulte a pasta [gabaritos/](gabaritos/) **depois de tentar de verdade**. Errar tentando ensina mais do que ler a resposta.

## Requisitos

| Ferramenta | Mínima | Recomendada |
| --- | --- | --- |
| Node.js | 22.18 (primeira que executa `.ts` sem opção extra) | 26 (LTS) |
| npm | A que vem junto com o Node | A que vem junto com o Node |
| Editor | Qualquer editor de texto | VS Code |

O TypeScript (`tsc`) não precisa ser instalado à parte: o `npm install` na raiz do repositório já o traz. O passo a passo está no [Guia do aluno](GUIA-DO-ALUNO.md).

## A trilha de aprendizagem

Os módulos estão agrupados em cinco fases. Na hora de revisar, procure primeiro a fase e depois o módulo:

```mermaid
flowchart TD
    subgraph F ["Fundamentos"]
        direction LR
        M00["00: Preparação"] --> M01["01: Tipos"] --> M02["02: Por que POO?"] --> M03["03: Classes e objetos"]
    end

    subgraph P ["Objetos bem protegidos"]
        direction LR
        M04["04: Construtores e sobrecarga"] --> M05["05: Encapsulamento"] --> M06["06: Validação e integridade"] --> M07["07: static e utilitárias"]
    end

    subgraph D ["Dados e interação"]
        direction LR
        M08["08: Coleções"] --> M09["09: Entrada de dados e menus"] --> M10["10: Igualdade de objetos"]
    end

    subgraph R ["Reuso e contratos"]
        direction LR
        M11["11: Herança"] --> M12["12: Sobrescrita e polimorfismo"] --> M13["13: Abstração"] --> M14["14: Interfaces"]
    end

    subgraph C ["Robustez e fechamento"]
        direction LR
        M15["15: Exceções"] --> M16["16: Refatoração"] --> M17["17: Estudo de caso: banco"] --> M18["18: Projeto integrador"]
    end

    F --> P --> D --> R --> C
```

| Módulo | Tema | O que você vai aprender | Situação |
| --- | --- | --- | --- |
| [00](modulo-00-preparacao/) | Preparação do ambiente | Instalar o Node, verificar com `tsc`, executar com `node` | Pronto |
| [01](modulo-01-tipos/) | Tipos | `string`, `number`, `boolean`, listas, `interface`, união literal, `types/` e `import type` | Pronto |
| [02](modulo-02-por-que-poo/) | Por que POO? | O problema que a orientação a objetos resolve, comparando o procedural bem escrito com a classe | Pronto |
| [03](modulo-03-classes-e-objetos/) | Classes e objetos | Classe, objeto, atributo, método, construtor, `this` | Pronto |
| [04](modulo-04-construtores-e-sobrecarga/) | Construtores e sobrecarga | Valores padrão, assinaturas de sobrecarga e métodos estáticos de fábrica | Pronto |
| [05](modulo-05-encapsulamento/) | Encapsulamento | `private` e `#campo`, `get`/`set`, propriedade só de leitura, `toString()` | Pronto |
| [06](modulo-06-validacao-e-integridade/) | Validação e integridade | Recusar valores inválidos (inclusive `NaN`), construtor que valida | Pronto |
| [07](modulo-07-static-e-classes-utilitarias/) | static e classes utilitárias | Membros `static`, constantes, classes utilitárias | Em conversão (Java) |
| [08](modulo-08-colecoes/) | Coleções | Listas tipadas, `for...of`, `Map`, `Set` | Em conversão (Java) |
| [09](modulo-09-scanner-e-menus/) | Entrada de dados e menus | Leitura do teclado, menus interativos, CRUD em memória | Em conversão (Java) |
| [10](modulo-10-igualdade-de-objetos/) | Igualdade de objetos | `===` vs igualdade por conteúdo, objetos em `Map` e `Set` | Em conversão (Java) |
| [11](modulo-11-heranca/) | Herança | `extends`, `super`, `override`, reaproveitamento de código | Em conversão (Java) |
| [12](modulo-12-sobrescrita-e-polimorfismo/) | Sobrescrita e polimorfismo | Sobrecarga × sobrescrita, polimorfismo | Em conversão (Java) |
| [13](modulo-13-abstracao/) | Abstração | Classes e métodos abstratos | Em conversão (Java) |
| [14](modulo-14-interfaces/) | Interfaces | Contratos entre classes, `implements`, múltiplas interfaces | Em conversão (Java) |
| [15](modulo-15-excecoes/) | Exceções | `try/catch/finally`, `throw`, classes de erro personalizadas | Em conversão (Java) |
| [16](modulo-16-refatoracao/) | Refatoração | Extrair funções e classes, eliminar repetição, melhorar nomes | Em conversão (Java) |
| [17](modulo-17-estudo-de-caso-banco/) | Estudo de caso: banco | Um sistema completo que integra tudo que foi visto | Em conversão (Java) |
| [18](modulo-18-projeto-integrador/) | Projeto integrador | Você constrói seu próprio sistema, do zero | Em conversão (Java) |

> Os módulos marcados "Em conversão (Java)" ainda têm código Java e textos da versão original. Os temas listados para eles são o plano da versão TypeScript e podem ser ajustados conforme a conversão avança.

## Os 4 pilares da POO e onde eles aparecem

A orientação a objetos se apoia em quatro ideias centrais. Elas são apresentadas aos poucos, sempre com código:

| Pilar | Em uma frase | Módulos |
| --- | --- | --- |
| Encapsulamento | Cada objeto protege seus dados e só expõe o necessário | 05, 06, 07 |
| Herança | Classes podem reaproveitar e especializar outras classes | 11 |
| Polimorfismo | O mesmo comando se comporta diferente conforme o objeto real | 12, 14 |
| Abstração | Modelar só o que importa do problema, escondendo detalhes | 02, 13, 14 |

## Estrutura de cada módulo

```text
modulo-XX-nome/
├── README.md        <- a aula: teoria, exemplo explicado, erros comuns
├── exemplo/         <- código pronto para verificar, executar e estudar
│   ├── types/       <- os tipos do problema (interface, type), um arquivo por tipo
│   ├── model/       <- as classes de domínio (Pessoa, Conta, Aluno...)
│   ├── util/        <- funções auxiliares (validações, cálculos), quando houver
│   ├── exception/   <- classes de erro personalizadas, quando houver
│   └── app/         <- os programas executáveis (o que você roda com `node`)
└── exercicios/      <- enunciados para você resolver
```

Essa separação em pastas (`types`, `model`, `util`, `exception`, `app`) é uma convenção usada em todos os módulos e muito parecida com a que você encontrará em projetos profissionais. Ela também segue a receita da trilha: **tipos primeiro**, depois o código que os usa, por último o programa que executa tudo.

## Verificar e executar

Na raiz do repositório:

```bash
npm install                  # Uma vez só
npx tsc --noEmit             # Verifica os tipos (não executa nada)
node caminho/do/arquivo.ts   # Executa um programa
npm run verificar            # Verifica tudo e roda todos os programas de entrada
```

## Material de apoio

- [GUIA-DO-ALUNO.md](GUIA-DO-ALUNO.md): como instalar tudo e como verificar e executar os projetos.
- [GLOSSARIO.md](GLOSSARIO.md): todos os termos de POO explicados em linguagem simples.
- [material-apoio/resumo-sintaxe.md](material-apoio/resumo-sintaxe.md): cola rápida da sintaxe TypeScript usada nos módulos.
- [material-apoio/rubrica-avaliacao.md](material-apoio/rubrica-avaliacao.md): como os exercícios são avaliados.
- [gabaritos/](gabaritos/): resoluções comentadas dos exercícios (use com responsabilidade).

## Público-alvo

Estudantes de tecnologia e iniciantes em programação que queiram aprender POO de forma aplicada com TypeScript, além de quem deseja revisar os fundamentos com uma progressão organizada.

## Licença

- **Conteúdo** (textos, exercícios e materiais didáticos): [CC BY-NC-SA 4.0](LICENSE-CONTEUDO.md). Uso e adaptação livres com crédito, sem fins comerciais, e compartilhando sob a mesma licença.
- **Código** (exemplos e scripts): [MIT](LICENSE).

Autor: [Mateus Redivo](https://github.com/Mateus-Redivo).
