# Módulo 07 — Coleções

Até agora criamos dois ou três objetos "na mão". Sistemas reais gerenciam **muitos** objetos. Neste módulo você aprende a guardar vários objetos numa lista e percorrê-la, a base de qualquer sistema de cadastro.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Guardar objetos em um `ArrayList`
- [ ] Percorrer uma lista com `for-each`
- [ ] Acessar, contar e remover elementos por índice

## Pré-requisitos

[Módulo 06](../modulo-06-static-e-classes-utilitarias/) concluído.

## Conceito

### ArrayList: a prateleira de objetos

Um array comum (`Aluno[10]`) tem tamanho fixo. O `ArrayList` cresce sozinho:

```java
List<Aluno> alunos = new ArrayList<>();
alunos.add(new Aluno("Ana", 25, 1));   // Guarda
alunos.get(0);                          // Pega pelo índice
alunos.size();                          // Quantos tem
alunos.remove(0);                       // Remove pelo índice
```

O `<Aluno>` (generics) avisa ao compilador: "esta lista só aceita `Aluno`". Tentar adicionar outra coisa nem compila: mais um erro pego de graça, antes de executar.

Para percorrer, o for-each é o mais legível:

```java
for (Aluno aluno : alunos) {
    System.out.println(aluno);   // Usa o toString() de Aluno
}
```

> **Novidade do Java 21:** as listas ganharam atalhos para as pontas:
>
> ```java
> alunos.getFirst();    // O primeiro, como alunos.get(0)
> alunos.getLast();     // O último, sem escrever alunos.get(alunos.size() - 1)
> alunos.reversed();    // A lista vista de trás para frente
> ```

> **Novidade do Java 25:** `import module java.base;` importa de uma vez os pacotes do módulo `java.base`, entre eles o `java.util`:
>
> ```java
> import module java.base;   // Já traz List e ArrayList
> ```
>
> A trilha segue com um `import` por classe, que funciona no 17 e deixa claro de onde vem cada coisa.

## Exemplo guiado

- [model/Aluno.java](exemplo/model/Aluno.java): nome, idade e plano, com `toString()`.
- [app/TesteColecoes.java](exemplo/app/TesteColecoes.java): cria uma lista, adiciona, percorre, acessa por índice e remove.

```bash
cd exemplo
javac -d bin model/*.java app/*.java
java -cp bin app.TesteColecoes
```

Roteiro de leitura:

1. Em `Aluno.java`, veja o `toString()`, que é o que aparece quando a lista é impressa.
2. Em `TesteColecoes.java`, acompanhe quantos alunos a lista tem depois de cada operação.
3. Preveja o que sobra depois do `remove`, execute e confira.

Experimente: peça `alunos.get(10)` numa lista que tem poucos alunos, execute e leia a exceção. Depois tente `alunos.add("Ana")` e veja o compilador recusar antes de executar.

## Exercícios

1. [EXERCICIO-01-playlist.md](exercicios/EXERCICIO-01-playlist.md) (fixação): uma lista de músicas com cálculo de duração total.
2. [EXERCICIO-02-turma.md](exercicios/EXERCICIO-02-turma.md) (aplicação): busca, agregação e filtro para uma lista nova.
3. [EXERCICIO-03-estoque-de-jogos.md](exercicios/EXERCICIO-03-estoque-de-jogos.md) (desafio): busca que precisa diferenciar dois tipos de "não encontrado".

## Auto-avaliação

- [ ] Sei criar, popular e percorrer um `ArrayList` sem consultar exemplo
- [ ] Sei explicar por que `List<Aluno>` recusa guardar outra coisa que não seja `Aluno`
- [ ] Sei acessar um elemento pelo índice e sei o que acontece se o índice não existir

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| `IndexOutOfBoundsException` ao acessar ou remover | Índice fora do tamanho da lista: valide contra `lista.size()` |
| Modificar a lista dentro de um for-each | `ConcurrentModificationException`. Remova por índice fora do laço, ou use um `Iterator` (fora do escopo deste módulo) |
| Esquecer o `import java.util.ArrayList;` | `ArrayList` não é reconhecido pelo compilador |

---

Anterior: [Módulo 06](../modulo-06-static-e-classes-utilitarias/) | Próximo: [Módulo 08 — Scanner e menus](../modulo-08-scanner-e-menus/)
