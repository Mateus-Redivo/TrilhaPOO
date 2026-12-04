# Glossário de POO

Termos que aparecem nos módulos, explicados em linguagem simples. Sempre que um README usar uma palavra que você não reconhece, procure aqui antes de seguir.

Os termos estão em ordem alfabética, e a marca no fim de cada verbete diz em qual módulo o termo é apresentado.

## A

**Abstração**: o pilar de "modelar só o que importa" para o problema. Na classe `Aluno` de uma academia, guardamos nome, idade e plano, e ignoramos a cor dos olhos. *(Módulo 01)*

**ArrayList / List**: coleção que cresce conforme necessário e guarda vários objetos de um mesmo tipo, como em `List<Aluno> alunos = new ArrayList<>()`. *(Módulo 07)*

**Atributo**: uma variável que pertence ao objeto e guarda o estado dele. `nome` e `idade` são atributos de `Pessoa`. *(Módulo 02)*

## B

**Bytecode**: o código intermediário que o `javac` gera nos arquivos `.class` e que a JVM executa. *(Módulo 00)*

## C

**Classe**: o molde que define quais dados e comportamentos os objetos daquele tipo terão. A classe `Pessoa` sozinha não é nenhuma pessoa específica. *(Módulo 02)*

**Classe abstrata**: classe marcada com `abstract`, que não pode ser criada com `new` e existe para ser mãe de outras. Pode ter métodos sem corpo, que as filhas são obrigadas a implementar. *(Módulo 12)*

**Classe utilitária**: classe que só reúne métodos `static` de apoio, sem guardar estado, e costuma ter o construtor privado. *(Módulo 06)*

**Compilador (`javac`)**: o programa que traduz o código-fonte em bytecode e aponta os erros antes de o programa existir. *(Módulo 00)*

**Construtor**: o método chamado na hora do `new`, responsável por inicializar o objeto. Tem o mesmo nome da classe e não tem tipo de retorno. *(Módulo 02)*

## E

**Encapsulamento**: proteger os dados do objeto (`private`) e controlar o acesso por métodos. Impede que qualquer parte do programa mexa direto no atributo. *(Módulo 04)*

**`equals`**: método que responde se um objeto é igual a outro. A versão herdada compara referências, e a sobrescrevemos para comparar conteúdo. *(Módulo 09)*

**Exceção**: um objeto que representa um erro durante a execução, lançado com `throw` e tratado com `try/catch`. As verificadas obrigam tratamento, e as filhas de `RuntimeException` não. *(Módulo 14)*

## G

**Getter e Setter**: métodos de leitura (`getNome()`) e de escrita (`setNome(...)`) de um atributo privado. O setter é um bom lugar para validar. *(Módulo 04)*

## H

**`hashCode`**: um resumo numérico do objeto, usado por coleções como `HashSet` e `HashMap`. Se dois objetos são iguais pelo `equals`, o `hashCode` deles precisa ser igual. *(Módulo 09)*

**Herança**: uma classe (`Carro`) reaproveita e estende outra (`Veiculo`) usando `extends`. A filha ganha os membros da mãe e pode adicionar os seus. *(Módulo 10)*

## I

**Interface**: um contrato que declara o que deve existir, sem dizer como. Quem usa `implements` é obrigado a escrever os métodos, e uma classe pode implementar várias. *(Módulo 13)*

## J

**JDK**: o kit de desenvolvimento do Java, que traz o compilador, a máquina virtual e as ferramentas. *(Módulo 00)*

**JVM**: a máquina virtual do Java, que executa o bytecode em qualquer sistema operacional. *(Módulo 00)*

## M

**Método**: uma ação que o objeto sabe realizar, geralmente usando os próprios atributos. `calcularIMC()` é um método de `Pessoa`. *(Módulo 02)*

## O

**Objeto (ou instância)**: um exemplar concreto criado a partir da classe com `new`, com valores próprios. Mudar um objeto não afeta o outro. *(Módulo 02)*

## P

**Pacote (`package`)**: uma pasta lógica que organiza classes relacionadas. A trilha usa `model`, `app`, `util` e `exception`. *(Módulo 02)*

**Polimorfismo**: "muitas formas": tratar objetos de classes diferentes por um tipo comum e deixar cada um responder do seu jeito. *(Módulo 11)*

## R

**Refatoração**: melhorar a estrutura interna do código sem mudar o comportamento, como extrair métodos e classes, renomear e eliminar repetição. *(Módulo 15)*

## S

**`Scanner`**: classe do Java usada para ler o que o usuário digita no terminal. *(Módulo 08)*

**Sobrecarga (overload)**: vários métodos ou construtores com o mesmo nome e listas de parâmetros diferentes na mesma classe. *(Módulo 03)*

**Sobrescrita (override)**: a classe filha fornece uma nova implementação para um método herdado, com a mesma assinatura. Marcamos com `@Override` para o compilador conferir. *(Módulo 10)*

**`static`**: marca atributos e métodos que pertencem à classe, e não a cada objeto. Um programa feito só de `static` é procedural disfarçado. *(Módulo 06)*

**`super`**: dentro da classe filha, referencia a classe mãe. `super(...)` chama o construtor dela e `super.metodo()` chama a versão original de um método. *(Módulo 10)*

## T

**`this`**: referência ao próprio objeto, muito usada para diferenciar o atributo do parâmetro de mesmo nome (`this.nome = nome`). *(Módulo 02)*

**`toString()`**: método que devolve o objeto em forma de texto. Sobrescrevê-lo faz `System.out.println(objeto)` imprimir algo legível. *(Módulo 04)*

## V

**Validação**: conferir o sentido de um valor antes de aceitá-lo, no setter e no construtor, para que o objeto nunca fique num estado inválido. *(Módulo 05)*
