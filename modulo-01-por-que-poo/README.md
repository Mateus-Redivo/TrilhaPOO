# Módulo 01 — Por que Programação Orientada a Objetos?

Antes de aprender **como** usar POO, você merece saber **por que** ela existe. Este módulo apresenta o mesmo programa escrito de dois jeitos e deixa você tirar as conclusões.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Explicar as limitações do estilo procedural quando o programa cresce
- [ ] Reconhecer a ideia central da POO: juntar dados e comportamento
- [ ] Citar os 4 pilares da POO e dizer, em uma frase, o que cada um significa
- [ ] Apontar, em um código dado, o que é abstração

## Pré-requisitos

[Módulo 00](../modulo-00-preparacao/) concluído: você compila e executa Java sem sofrimento.

## Conceito

### Dois jeitos de organizar um programa

No estilo **procedural**, os dados ficam de um lado e as funções que mexem neles ficam de outro. No estilo **orientado a objetos**, os dois andam juntos. Pense numa cozinha: de um jeito, os ingredientes ficam todos sobre a mesma bancada e cada receita pega o que precisa; do outro, cada prato tem sua própria marmita, com os ingredientes e o modo de preparo.

```java
// Procedural: variáveis soltas, e as funções dependem delas
static double peso;
static double altura;

// Orientado a objetos: cada pessoa carrega os seus dados
Pessoa ana = new Pessoa("Ana", 62.0, 1.65);
Pessoa bruno = new Pessoa("Bruno", 98.5, 1.78);
```

O diagrama compara as duas organizações:

```mermaid
flowchart TB
    subgraph Procedural
        F1["receberPeso()"] --> V["variáveis soltas<br>peso, altura"]
        F2["receberAltura()"] --> V
        F3["calcularIMC()"] --> V
    end
    subgraph "Orientado a objetos"
        subgraph "objeto ana"
            A1["peso = 62.0<br>altura = 1.65"] --- A2["calcularIMC()"]
        end
        subgraph "objeto bruno"
            B1["peso = 98.5<br>altura = 1.78"] --- B2["calcularIMC()"]
        end
    end
```

No lado procedural, todas as funções disputam as mesmas variáveis. No lado orientado a objetos, cada objeto é um "pacote fechado" de dados e comportamento. Essa é a ideia central de toda a disciplina.

### Abstração: a primeira decisão de projeto

Ao criar a classe `Pessoa` para uma calculadora de IMC, escolhemos guardar **nome, peso e altura**, e mais nada. Uma pessoa real tem CPF, endereço, cor preferida, mas nada disso importa para calcular IMC.

**Abstrair é decidir o que entra no modelo e o que fica de fora**, guiado pelo problema que se quer resolver. A mesma "pessoa" seria modelada com outros atributos num sistema de RH (salário, cargo) ou num hospital (tipo sanguíneo, alergias). Não existe modelo certo universal: existe modelo adequado ao problema.

Você fará essa decisão em todos os exercícios dos próximos módulos.

### Os 4 pilares (apresentação rápida)

Guarde os nomes; cada um é desenvolvido mais adiante:

| Pilar | Em uma frase | Onde aparece |
| --- | --- | --- |
| Abstração | Modelar só o que importa para o problema | Aqui, e nos módulos 12 e 13 |
| Encapsulamento | O objeto protege seus dados e controla o acesso a eles | Módulos 04 e 05 |
| Herança | Classes reaproveitam e especializam outras classes | Módulo 10 |
| Polimorfismo | O mesmo comando se comporta diferente conforme o objeto | Módulos 11 e 13 |

## Exemplo guiado

Na pasta [exemplo/](exemplo/) há duas versões de uma calculadora de IMC:

- [versao-procedural/CalculadoraIMC.java](exemplo/versao-procedural/CalculadoraIMC.java): funções soltas (`static`) operando sobre variáveis soltas.
- [versao-poo/Pessoa.java](exemplo/versao-poo/Pessoa.java): uma classe que junta os dados e os cálculos.
- [versao-poo/App.java](exemplo/versao-poo/App.java): o programa que cria os objetos e pede que cada um mostre seu resultado.

Você ainda não precisa entender cada linha. Execute as duas. A primeira pergunta dados pelo teclado; escolha `0` para sair.

```bash
cd exemplo/versao-procedural
javac CalculadoraIMC.java
java CalculadoraIMC

cd ../versao-poo
javac *.java
java App
```

Roteiro de leitura:

1. Em `CalculadoraIMC.java`, repare que `peso` e `altura` são variáveis soltas, visíveis para o arquivo inteiro.
2. Veja como `receberPeso()` e `calcularIMC()` dependem dessas variáveis. Funciona bem: para um programa deste tamanho, o estilo procedural dá conta.
3. Faça o teste mental que muda tudo: **e se o programa precisar calcular o IMC de duas pessoas ao mesmo tempo?** Você precisaria de `peso1`, `altura1`, `peso2`, `altura2`, e cada função precisaria saber de qual pessoa está falando. Com dez pessoas, o código vira um nó.
4. Abra `Pessoa.java`. Peso e altura viraram **atributos**, e `calcularIMC()` virou um **método**: a pessoa calcula o *próprio* IMC.
5. Em `App.java`, note que dez pessoas são só dez `new Pessoa(...)`. Cada objeto carrega seus dados.

Experimente: no `App.java`, crie uma terceira pessoa e chame `exibirResultado()` nela. Depois tente fazer o mesmo na versão procedural, guardando as três ao mesmo tempo, e conte quantas variáveis novas apareceriam.

### Para discutir em aula

- A versão procedural é "errada"? (Dica: não. A questão é escala e manutenção.)
- Que atributos você escolheria para uma classe `Pessoa` de um app de banco? E de uma rede social?

## Exercícios

1. [EXERCICIO-01-prevendo-o-no.md](exercicios/EXERCICIO-01-prevendo-o-no.md) (fixação): prever no papel o custo de escalar a versão procedural.
2. [EXERCICIO-02-identificando-abstracao.md](exercicios/EXERCICIO-02-identificando-abstracao.md) (aplicação): decidir o que entra e o que fica de fora do modelo em três domínios diferentes.
3. [EXERCICIO-03-os-4-pilares.md](exercicios/EXERCICIO-03-os-4-pilares.md) (desafio): reconhecer os 4 pilares na descrição de um sistema, antes mesmo de escrever código.

## Auto-avaliação

- [ ] Consigo explicar com minhas palavras por que a versão procedural escala mal
- [ ] Consigo apontar no código onde os dados e o comportamento "se juntaram"
- [ ] Sei dizer o que foi abstraído (deixado de fora) na classe `Pessoa`
- [ ] Decorei os nomes dos 4 pilares

## Erros comuns

Neste módulo os erros não são de compilação, são de entendimento. E eles atrapalham os módulos seguintes:

| Erro | O que está acontecendo |
| --- | --- |
| Confundir classe com objeto | A classe é a **planta**; o objeto é a **casa construída**. Um `new` = uma casa. Duas casas com a mesma planta são objetos diferentes |
| Achar que POO é sempre melhor | Para um script de 20 linhas, procedural é mais direto. POO paga o próprio custo quando o programa cresce e passa a ter muitas "coisas" iguais com dados diferentes |
| Traduzir "objeto" por "coisa física" | Um objeto pode ser um `Pedido`, uma `Reserva`, um `Pagamento`. Nada disso se pega com a mão |
| Achar que abstrair é "simplificar sempre" | Abstrair é escolher **em função do problema**. Tirar o CPF é acerto num app de IMC e erro grave num sistema bancário |
| Passar direto para o módulo 02 sem rodar as duas versões | O resto da disciplina responde a uma pergunta que você não terá feito |

---

Anterior: [Módulo 00](../modulo-00-preparacao/) | Próximo: [Módulo 02 — Classes e objetos](../modulo-02-classes-e-objetos/)
