# Resumo de sintaxe — cola rápida de POO em Java

Consulta rápida da sintaxe usada nos módulos, na ordem em que aparece. Para os conceitos, veja o [GLOSSARIO](../GLOSSARIO.md); aqui é só o "como se escreve".

## Classe, atributos, construtor (módulos 02 a 04)

```java
package model;

public class Pessoa {
    private String nome;                 // Atributo privado
    private int idade;

    public Pessoa(String nome, int idade) {   // Construtor
        this.nome = nome;                // this = este objeto
        this.idade = idade;
    }

    public Pessoa() {                    // Sobrecarga de construtor
        this("Sem nome", 0);             // Chama o outro construtor
    }

    public String getNome() { return nome; }          // Getter
    public void setNome(String nome) {                // Setter
        this.nome = nome;
    }

    @Override
    public String toString() {
        return "Pessoa [nome=" + nome + ", idade=" + idade + "]";
    }
}
```

```java
Pessoa p = new Pessoa("Ana", 30);        // Instanciar
System.out.println(p);                   // Imprime via toString()
```

## Validação em setter (módulo 05)

```java
public void setIdade(int idade) {
    if (idade < 0 || idade > 150) {
        System.out.println("Idade invalida: " + idade);
        return;                          // Recusa: atributo não muda
    }
    this.idade = idade;
}
```

## Método e classe utilitária static (módulo 06)

```java
public class Validacoes {
    public static boolean validarIdade(int idade) {
        return idade >= 0 && idade <= 150;
    }
}
// Uso, sem new:
if (Validacoes.validarIdade(20)) { ... }
```

## ArrayList e Scanner (módulos 07 e 08)

```java
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

List<Aluno> alunos = new ArrayList<>();
alunos.add(new Aluno("Ana", 25, 1));
alunos.get(0);                           // Acesso por índice
alunos.size();                           // Tamanho
alunos.remove(0);                        // Remover por índice

for (Aluno a : alunos) {                 // for-each
    System.out.println(a);
}

Scanner sc = new Scanner(System.in);
int op = sc.nextInt();
sc.nextLine();                           // Limpa o Enter do buffer!
String nome = sc.nextLine();
```

## equals e hashCode (módulo 09)

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;                       // Mesmo objeto
    if (o == null || getClass() != o.getClass()) return false;
    Aluno outro = (Aluno) o;
    return idade == outro.idade && nome.equals(outro.nome);
}

@Override
public int hashCode() {                               // MESMOS campos do equals
    return java.util.Objects.hash(nome, idade);
}
```

```java
a == b          // Compara REFERÊNCIAS (mesmo objeto?)
a.equals(b)     // Compara CONTEÚDO (se sobrescrito)
lista.contains(x)   // Usa equals por baixo dos panos
```

## Menu padrão (módulo 08)

```java
int op;
do {
    exibirMenu();
    op = lerOpcao();
    switch (op) {
        case 1 -> cadastrar();
        case 2 -> listar();
        case 0 -> System.out.println("Saindo...");
        default -> System.out.println("Opcao invalida.");
    }
} while (op != 0);
```

## Herança (módulo 10)

```java
public class Carro extends Veiculo {                 // Carro É UM Veiculo
    public Carro(String marca, String modelo, int ano, int portas) {
        super(marca, modelo, ano);                   // Construtor da mãe PRIMEIRO
        this.portas = portas;
    }

    @Override                                        // Sempre use
    public void exibirInfo() {
        super.exibirInfo();                          // Versão da mãe...
        System.out.println("Portas: " + portas);     // ...mais o extra
    }
}
```

Visibilidade: `private` (só a classe) | `protected` (classe + filhas) | `public` (todos).

## Classe abstrata (módulo 12)

```java
public abstract class Forma {                        // new Forma() NÃO compila
    public abstract double calcularArea();           // Sem corpo: filha implementa

    public void exibirInfo() {                       // Concreto: filhas herdam pronto
        System.out.println("Area: " + calcularArea());
    }
}
```

## Sobrecarga × sobrescrita (módulos 03 e 11)

```java
// SOBRECARGA: mesma classe, mesmo nome, parâmetros diferentes
public void pintar() { ... }
public void pintar(String cor) { ... }

// SOBRESCRITA: filha redefine método da mãe, mesma assinatura
@Override
public double calcularArea() { ... }
```

## Polimorfismo (módulos 11 e 13)

```java
List<Forma> formas = new ArrayList<>();
formas.add(new Circulo(...));
formas.add(new Retangulo(...));
for (Forma f : formas) {
    f.calcularArea();    // Executa a versão do objeto REAL, em cada volta
}
```

## Interface (módulo 13)

```java
public interface Pagavel {
    double calcularPagamento();          // public abstract por padrão
}

public class Freelancer implements Pagavel, Avaliavel {   // Várias de uma vez
    @Override
    public double calcularPagamento() { ... }
    // + obrigações de Avaliavel
}
```

## Exceções (módulo 14)

```java
// Personalizada checked (obriga tratamento)
public class SaldoInsuficienteException extends Exception {
    public SaldoInsuficienteException(String msg) { super(msg); }
}

// Lançar e declarar
public void sacar(double valor) throws SaldoInsuficienteException {
    if (valor > saldo) {
        throw new SaldoInsuficienteException("Faltou dinheiro");
    }
}

// Tratar
try {
    conta.sacar(500);
} catch (SaldoInsuficienteException e) {
    System.out.println("Falhou: " + e.getMessage());
} finally {
    System.out.println("Sempre executa");
}
```

## Compilar e executar (todos os módulos)

```bash
cd modulo-XX-nome/exemplo
javac -d bin model/*.java util/*.java app/*.java   # Inclua só as pastas que existirem
java -cp bin app.NomeDaClasseComMain
```
