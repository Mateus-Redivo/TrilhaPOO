# Programação Orientada a Objetos com Java

Bem-vindo! Este repositório é a trilha oficial da disciplina de **POO** com Java. Ele foi organizado como uma **sequência de módulos**: cada módulo é uma aula autocontida, com teoria, exemplos, exercícios e um checklist para você saber se está pronto para avançar.

## Público-alvo

Estudantes de tecnologia e iniciantes em Java que queiram aprender POO de forma aplicada, além de quem deseja revisar os fundamentos com uma progressão organizada.

## Requisitos

| Ferramenta | Mínima | Recomendada |
| --- | --- | --- |
| JDK | 17 | 25 (LTS) |
| Editor | Qualquer editor de texto | VS Code com a extensão Extension Pack for Java |

O código da trilha funciona a partir do JDK 17. Os quadros **Novidade do Java** dentro dos módulos mostram recursos mais novos da linguagem e dizem a versão em que chegaram.

O passo a passo de instalação está no [Guia do aluno](GUIA-DO-ALUNO.md).

**Conhecimento prévio:** nenhum. O [Guia do aluno](GUIA-DO-ALUNO.md) começa do zero.

## Como estudar com este repositório

1. **Siga a ordem dos módulos.** Cada módulo assume que você concluiu o anterior.
2. Em cada módulo, **leia o README primeiro** (a teoria), depois **execute o código de `exemplo/`** e só então **faça os exercícios** de `exercicios/`.
3. Use o **checklist de auto-avaliação** no fim de cada módulo. Se algum item falhar, revise antes de seguir.
4. Só consulte a pasta [gabaritos/](gabaritos/) **depois de tentar de verdade**. Errar tentando ensina mais do que ler a resposta.
5. Nunca programou antes? Comece pelo [Guia do aluno](GUIA-DO-ALUNO.md).

## A trilha de aprendizagem

O fluxograma mostra a trilha inteira, agrupada por fase. Cada seta quer dizer "o que vem depois assume que você concluiu o anterior".

```mermaid
flowchart TD
    subgraph F ["Fundamentos"]
        direction LR
        M00["00: Preparação"] --> M01["01: Por que POO?"] --> M02["02: Classes e objetos"]
    end

    subgraph P ["Objetos bem protegidos"]
        direction LR
        M03["03: Construtores e sobrecarga"] --> M04["04: Encapsulamento"] --> M05["05: Validação e integridade"] --> M06["06: static e utilitárias"]
    end

    subgraph D ["Dados e interação"]
        direction LR
        M07["07: Coleções"] --> M08["08: Scanner e menus"] --> M09["09: Igualdade de objetos"]
    end

    subgraph R ["Reuso e contratos"]
        direction LR
        M10["10: Herança"] --> M11["11: Sobrescrita e polimorfismo"] --> M12["12: Abstração"] --> M13["13: Interfaces"]
    end

    subgraph C ["Robustez e fechamento"]
        direction LR
        M14["14: Exceções"] --> M15["15: Refatoração"] --> M16["16: Estudo de caso: banco"] --> M17["17: Projeto integrador"]
    end

    F --> P --> D --> R --> C
```

| Módulo | Tema | O que você vai aprender |
| --- | --- | --- |
| [00](modulo-00-preparacao/) | Preparação do ambiente | Instalar o JDK, compilar e executar seu primeiro programa |
| [01](modulo-01-por-que-poo/) | Por que POO? | O problema que a orientação a objetos resolve, comparando o mesmo programa em duas versões |
| [02](modulo-02-classes-e-objetos/) | Classes e objetos | Classe, objeto, atributo, método, construtor, `this` |
| [03](modulo-03-construtores-e-sobrecarga/) | Construtores e sobrecarga | Mais de um construtor, a regra da sobrecarga |
| [04](modulo-04-encapsulamento/) | Encapsulamento | `private`, getters e setters, `toString()` |
| [05](modulo-05-validacao-e-integridade/) | Validação e integridade | Setters que recusam valores inválidos, construtor que valida |
| [06](modulo-06-static-e-classes-utilitarias/) | static e classes utilitárias | Métodos `static`, `static final`, `this(...)` encadeado |
| [07](modulo-07-colecoes/) | Coleções | `ArrayList`, for-each |
| [08](modulo-08-scanner-e-menus/) | Scanner e menus | `Scanner`, menus interativos, CRUD em memória |
| [09](modulo-09-igualdade-de-objetos/) | Igualdade de objetos | `==` vs `equals`, contrato `equals`/`hashCode` |
| [10](modulo-10-heranca/) | Herança | `extends`, `super`, `@Override`, reaproveitamento de código |
| [11](modulo-11-sobrescrita-e-polimorfismo/) | Sobrescrita e polimorfismo | Sobrecarga × sobrescrita, ligação dinâmica, polimorfismo |
| [12](modulo-12-abstracao/) | Abstração | Classes e métodos abstratos |
| [13](modulo-13-interfaces/) | Interfaces | Contratos entre classes, `implements`, múltiplas interfaces |
| [14](modulo-14-excecoes/) | Exceções | `try/catch/finally`, `throw`, `throws`, exceções personalizadas |
| [15](modulo-15-refatoracao/) | Refatoração | Extrair métodos e classes, eliminar repetição, melhorar nomes |
| [16](modulo-16-estudo-de-caso-banco/) | Estudo de caso: banco | Um sistema completo que integra tudo que foi visto |
| [17](modulo-17-projeto-integrador/) | Projeto integrador | Você constrói seu próprio sistema, do zero |

## Os 4 pilares da POO e onde eles aparecem

A orientação a objetos se apoia em quatro ideias centrais. Elas são apresentadas aos poucos, sempre com código:

| Pilar | Em uma frase | Módulos |
| --- | --- | --- |
| Encapsulamento | Cada objeto protege seus dados e só expõe o necessário | 04, 05, 06 |
| Herança | Classes podem reaproveitar e especializar outras classes | 10 |
| Polimorfismo | O mesmo comando se comporta diferente conforme o objeto real | 11, 13 |
| Abstração | Modelar só o que importa do problema, escondendo detalhes | 01, 12, 13 |

## Revisões

Cada fase tem uma [revisão](revisoes/README.md) com três exercícios que misturam o que foi ensinado nela. Não são pré-requisito de nenhum módulo.

## Estrutura de cada módulo

```text
modulo-XX-nome/
├── README.md        <- a aula: teoria, exemplo explicado, erros comuns
├── exemplo/         <- código pronto para compilar e estudar
│   ├── model/       <- as classes de domínio (Pessoa, Conta, Aluno...)
│   ├── app/         <- as classes executáveis (com o método main)
│   ├── util/        <- classes auxiliares (validações), quando houver
│   └── exception/   <- exceções personalizadas, quando houver
└── exercicios/      <- enunciados para você resolver
```

Essa separação em pacotes (`model`, `app`, `util`, `exception`) é uma convenção usada em todos os módulos e muito parecida com a que você encontrará em projetos profissionais.

## Material de apoio

- [GUIA-DO-ALUNO.md](GUIA-DO-ALUNO.md): como instalar tudo e como compilar e executar os projetos.
- [GLOSSARIO.md](GLOSSARIO.md): todos os termos de POO explicados em linguagem simples.
- [material-apoio/resumo-sintaxe.md](material-apoio/resumo-sintaxe.md): cola rápida da sintaxe Java usada nos módulos.
- [material-apoio/rubrica-avaliacao.md](material-apoio/rubrica-avaliacao.md): como os exercícios são avaliados.
- [gabaritos/](gabaritos/): resoluções comentadas dos exercícios (use com responsabilidade).

## Licença

- **Conteúdo** (textos, exercícios e materiais didáticos): [CC BY-NC-SA 4.0](LICENSE-CONTEUDO.md). Uso e adaptação livres com crédito, sem fins comerciais, e compartilhando sob a mesma licença.
- **Código** (exemplos e scripts): [MIT](LICENSE).

Autor: [Mateus Redivo](https://github.com/Mateus-Redivo).
