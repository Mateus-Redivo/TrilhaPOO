# Guia do Aluno

Este guia resolve a parte chata antes da parte divertida: deixar seu computador pronto para compilar e executar Java, e ensinar o fluxo de trabalho que usaremos em todos os módulos.

## 1. O que instalar

| Programa | Para que serve | Versão |
| --- | --- | --- |
| JDK (Java Development Kit) | Traz o compilador (`javac`) e a máquina virtual (`java`) | **25 (LTS)** recomendada. A mínima é a **17** |
| Visual Studio Code | Onde você escreve o código | A mais recente |
| Git (opcional) | Baixa o repositório e as atualizações | A mais recente |

## 2. Instalação passo a passo: JDK e VS Code

### JDK

1. Baixe o [Eclipse Temurin](https://adoptium.net/) (gratuito) ou o JDK da Oracle, na versão 25.
2. Instale aceitando as opções padrão (no Windows, marque a opção de adicionar ao PATH se aparecer).
3. Abra um terminal **novo** e confirme:

```bash
java -version
javac -version
```

Se os dois comandos mostrarem um número de versão igual ou maior que 17, está tudo certo. Se aparecer que o comando não foi reconhecido, o JDK não está no PATH: feche e abra o terminal de novo e, se continuar, peça ajuda ao professor.

### Editor: VS Code

1. Instale o [Visual Studio Code](https://code.visualstudio.com/).
2. Dentro dele, instale a extensão **Extension Pack for Java** (da Microsoft).
3. Com essa extensão, um botão "Run" aparece em cima de todo método `main`.

## 3. Instalação passo a passo: o repositório

1. Baixe o repositório. Com o Git:

```bash
git clone https://github.com/Mateus-Redivo/TrilhaPOO.git
```

   Sem o Git: na [página do repositório](https://github.com/Mateus-Redivo/TrilhaPOO), clique em **Code** e depois em **Download ZIP**, e extraia o arquivo numa pasta sua.

2. No VS Code, abra a **pasta do repositório** (não um arquivo solto).
3. Abra o terminal do VS Code (menu **Terminal**, opção **New Terminal**). Ele já começa na raiz do repositório.

## 4. Como rodar os exemplos

Todos os módulos seguem a mesma estrutura, então o processo é sempre igual. Exemplo com o módulo 02:

```bash
cd modulo-02-classes-e-objetos/exemplo

# Compilar (o -d bin manda os .class para a pasta bin)
javac -d bin model/*.java app/*.java

# Executar (repare que usamos o nome completo: pacote.Classe)
java -cp bin app.TestePessoa
```

Regras gerais:

- Compile **a partir da pasta `exemplo/`** do módulo, nunca de dentro de `model/` ou `app/`.
- Se o módulo tiver `util/` ou `exception/`, inclua no `javac`: `javac -d bin model/*.java util/*.java app/*.java`
- A classe executável (a que tem `main`) está sempre no pacote `app`.
- Nos módulos 00, 01 e 15 (versão "antes") há arquivos sem pacote. O README de cada um mostra o comando.

Pelo VS Code é ainda mais simples: abra o arquivo da pasta `app/` e clique em "Run" sobre o método `main`.

## 5. Como testar ou conferir o resultado

| O que você vê | O que significa |
| --- | --- |
| O `javac` não escreve nada | Compilou. Os arquivos `.class` estão prontos para executar |
| O `javac` escreve linhas com `error:` | Há algo para consertar. Comece pelo **primeiro** erro da lista |
| O `java` imprime o texto esperado | O programa fez o que devia. Compare com a sua previsão ou com o "Exemplo de saída" do exercício |
| O `java` mostra `Exception in thread "main"` | O programa quebrou durante a execução. A mensagem aponta a exceção, o arquivo e a linha |

Alguns exemplos de saída mostram números com vírgula (`R$ 155,40`). Quem formata com `printf` segue o idioma do sistema, então num computador em inglês aparece ponto.

## 6. Convenção do repositório

Todos os exemplos e gabaritos seguem a mesma regra de acentuação, e espera-se o mesmo dos seus exercícios:

| Onde | Acento | Por quê |
| --- | --- | --- |
| Comentários e Javadoc | **Com acento**, português correto | O comentário existe para ser lido por gente. Ele nunca vai para a tela |
| Mensagens de `System.out.println` | **Sem acento** | O texto vai para o console, e dependendo do sistema `"Olá"` pode aparecer como `Ol�` |
| Nomes de classes | Sem acento, em `PascalCase` | `Pessoa`, `ContaCorrente` |
| Nomes de métodos e variáveis | Sem acento, em `camelCase` | `calcularMedia`, nunca `calcularMédia` |
| Nomes de arquivos | Sem acento | O mesmo nome da classe que guardam (`Pessoa.java`) |

```java
// Define uma nova idade para a pessoa, se ela passar na validação
public void setIdade(int idade) {
    if (!Validacoes.idadeValida(idade)) {
        System.out.println("Erro: a idade nao pode ser negativa!");
        return;
    }
    this.idade = idade;
}
```

Parece um detalhe bobo, mas resolve um problema real: sem acento na string, **seu programa sai igual em qualquer computador do laboratório**, e você não perde meia aula caçando um erro que não é seu.

Se ainda assim você quiser acentos nas mensagens (no seu projeto final, por exemplo), use:

```bash
javac -encoding UTF-8 -d bin model/*.java app/*.java
java -Dstdout.encoding=UTF-8 -cp bin app.TestePessoa
```

A opção `-Dstdout.encoding` vale a partir do Java 19. Pelo botão "Run" do VS Code isso normalmente já vem resolvido.

## 7. Como fazer os exercícios

1. Leia o enunciado em `modulo-XX/exercicios/`.
2. Crie uma pasta para a sua solução **fora** das pastas de exemplo, em `minhas-solucoes/modulo-XX/exNN/` na raiz do repositório (essa pasta é sua).
3. Siga a estrutura de pastas pedida no enunciado (geralmente `model/` e `app/`).
4. Compile e execute de dentro da pasta da sua solução, como nos exemplos, e compare a saída com o "Exemplo de saída" do enunciado.
5. Passe pelos "Critérios de aceitação" do enunciado, um por um.
6. Só depois disso, se quiser, compare com o [gabarito](gabaritos/).

## 8. Fluxo de estudo recomendado

Repita este caminho em cada módulo:

```mermaid
flowchart LR
    A["Ler o README do módulo"] --> B["Rodar o exemplo"]
    B --> C["Compilar e conferir a saída"]
    C --> D["Mexer no exemplo e quebrar coisas"]
    D --> E["Fazer os exercícios"]
    E --> F["Checklist de auto-avaliação"]
    F -->|"Tudo ok"| G["Próximo módulo"]
    F -->|"Travou em algo"| A
```

O passo de quebrar coisas é sério: altere valores, remova um `private`, apague um `@Override` e veja o que o compilador reclama. Entender os erros é metade do aprendizado. Depois desfaça a sabotagem e confirme que tudo volta a funcionar.

## 9. Onde pedir ajuda

- Releia a seção "Erros comuns" do módulo: provavelmente seu problema está lá.
- Leia a primeira mensagem de erro com calma: ela diz o arquivo, a linha e o que o compilador esperava.
- Consulte o [Glossário](GLOSSARIO.md) quando um termo não fizer sentido.
- Traga a dúvida para a aula: erro de compilação é assunto de aula, não motivo de vergonha.
