# Módulo 00 — Preparação do ambiente

Antes de falar em classes e objetos, seu computador precisa transformar texto em programa. Aqui você instala o JDK, compila e executa pelo terminal e aprende a ler as primeiras mensagens de erro do compilador. É um módulo curto, e tudo que vem depois depende dele.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Instalar e verificar o JDK no seu computador
- [ ] Compilar um arquivo `.java` pelo terminal com `javac`
- [ ] Executar um programa Java com `java`
- [ ] Explicar a diferença entre código-fonte (`.java`) e bytecode (`.class`)

## Pré-requisitos

Nenhum. Este é o ponto de partida.

## Conceito

### Preparando a máquina

Siga o passo a passo completo de instalação no [Guia do aluno](../GUIA-DO-ALUNO.md). Volte aqui quando `java -version` e `javac -version` responderem no seu terminal.

### O que acontece ao "rodar Java"

Pense numa partitura: o compositor escreve, alguém a converte para o formato que o instrumento entende, e só então a música toca. Java também não executa seu texto diretamente. O diagrama mostra a etapa intermediária:

```mermaid
flowchart LR
    A["MeuPrograma.java<br>(código-fonte que você escreve)"] -->|"javac"| B["MeuPrograma.class<br>(bytecode)"]
    B -->|"java"| C["JVM executa<br>(qualquer sistema operacional)"]
```

- `javac` é o **compilador**: traduz seu código para bytecode e, de quebra, aponta seus erros de escrita antes de o programa existir.
- `java` inicia a **JVM** (máquina virtual), que executa o bytecode. É ela que torna o Java portátil: o mesmo `.class` roda em Windows, Linux e Mac.

### A porta de entrada do programa

Todo programa Java começa a executar por um método chamado `main`, dentro de uma classe:

```java
public class OlaTurma {

    public static void main(String[] args) {
        System.out.println("Ola, turma de POO!");
    }
}
```

Por enquanto, aceite o `public static void main(String[] args)` como "a porta de entrada do programa", onde a JVM começa. Cada palavra dessa assinatura vai fazer sentido ao longo dos módulos.

> **Regra de ouro:** o nome do arquivo é igual ao nome da classe `public`. A classe `OlaTurma` mora em `OlaTurma.java`.

> **Novidade do Java 25:** o primeiro programa pode ser bem mais curto. Um arquivo `OlaCurto.java` só com isto já executa:
>
> ```java
> void main() {
>     IO.println("Ola, turma de POO!");
> }
> ```
>
> ```bash
> java OlaCurto.java
> ```
>
> A classe fica implícita e `IO.println` faz o papel do `System.out.println`. A trilha usa a forma completa porque ela funciona desde o Java 17 e mostra a classe, que é o assunto daqui em diante.

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [OlaTurma.java](exemplo/OlaTurma.java): o primeiro programa, com duas mensagens no terminal.

Compile e execute:

```bash
cd exemplo
javac -d bin OlaTurma.java
java -cp bin OlaTurma
```

A opção `-d bin` manda o `.class` gerado para a pasta `bin`, separado do código-fonte, e `-cp bin` diz à JVM onde procurá-lo.

Roteiro de leitura:

1. Abra o arquivo e compare o nome da classe com o nome do arquivo.
2. Ache o `main` e preveja o que será impresso.
3. Compile, abra a pasta `bin` e veja o `OlaTurma.class` que o `javac` criou.
4. Execute e confira sua previsão.
5. Agora escreva o seu: crie um `OlaTurma.java` em `minhas-solucoes/modulo-00/`. Digite, não copie, para começar a criar memória muscular. Dentro dessa pasta, os comandos curtos bastam:

   ```bash
   javac OlaTurma.java
   java OlaTurma
   ```

Experimente: aprender a ler erros do compilador agora vai economizar horas depois. Faça cada sabotagem abaixo no seu arquivo, recompile e leia a mensagem com calma:

1. Remova o `;` do final de um `println`.
2. Escreva `system` com "s" minúsculo.
3. Renomeie a classe para `OlaTurma2` sem renomear o arquivo.
4. Apague uma das chaves `}` do final.

Desfaça tudo e confirme que volta a compilar.

## Exercícios

1. [EXERCICIO-01-cartao-de-visita.md](exercicios/EXERCICIO-01-cartao-de-visita.md) (fixação): seu primeiro programa do zero.
2. [EXERCICIO-02-decifrando-erros.md](exercicios/EXERCICIO-02-decifrando-erros.md) (aplicação): ler e consertar cinco erros de compilação.
3. [EXERCICIO-03-compilacao-vs-execucao.md](exercicios/EXERCICIO-03-compilacao-vs-execucao.md) (desafio): distinguir erro de compilação de erro de execução.

## Auto-avaliação

Antes de ir ao módulo 01, confirme:

- [ ] Sei compilar e executar um `.java` pelo terminal sem consultar nada
- [ ] Sei explicar o que o `javac` produz e quem executa esse produto
- [ ] Provoquei pelo menos dois erros de compilação e entendi as mensagens

## Erros comuns

| Sintoma | Causa provável |
| --- | --- |
| `'javac' não é reconhecido...` | JDK não instalado ou fora do PATH |
| `class OlaTurma is public, should be declared in a file named...` | Nome do arquivo diferente do nome da classe |
| `Could not find or load main class` | Você digitou `java OlaTurma.class` ou `java olaturma`. O certo é `java OlaTurma` |
| O terminal "não acha" o arquivo | Você está em outra pasta; use `cd` até a pasta do arquivo |

---

Próximo: [Módulo 01 — Por que POO?](../modulo-01-por-que-poo/)
