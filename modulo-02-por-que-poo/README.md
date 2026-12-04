# Módulo 02 — Por que Programação Orientada a Objetos?

Antes de aprender **como** usar POO, você merece saber **por que** ela existe. Este módulo apresenta o mesmo programa escrito de vários jeitos e deixa você tirar as conclusões. O jeito "sem POO" usado na comparação **não é um espantalho**: depois do [módulo 01](../modulo-01-tipos/) você já sabe escrever código procedural *bem feito*, com tipos, `interface` e funções. É contra ele que a POO vai se medir.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Explicar as limitações do estilo procedural quando o programa cresce, mesmo com registros tipados
- [ ] Reconhecer a ideia central da POO: juntar dados e comportamento
- [ ] Citar os 4 pilares da POO e dizer, em uma frase, o que cada um significa
- [ ] Apontar, em um código dado, o que é abstração

## Pré-requisitos

[Módulo 01](../modulo-01-tipos/) concluído: você descreve dados com `interface`, usa `types/` e `import type`.

## Conceito

### Juntar dados e comportamento

Pense num controle remoto. Você não abre o aparelho para mexer nos circuitos: aperta um botão, e o próprio aparelho sabe o que fazer com o que tem dentro. Um **objeto** funciona assim: guarda os seus dados e oferece as ações que trabalham sobre eles.

No estilo procedural, os dados ficam num registro e as funções ficam do lado de fora. No orientado a objetos, os dois moram juntos:

```ts
// Procedural: a função recebe o registro
const imcDaAna = calcularImc(ana);

// Orientado a objetos: o objeto calcula o próprio IMC
const imcDoObjeto = ana.calcularImc();
```

O diagrama compara as duas organizações:

```mermaid
flowchart TB
    subgraph Procedural
        R["registros abertos<br>{ nome, peso, altura }"]
        F1["calcularImc(pessoa)"] --> R
        F2["classificarImc(pessoa)"] --> R
        F3["qualquer código"] -.altera.-> R
    end
    subgraph "Orientado a objetos"
        subgraph "objeto ana"
            A1["peso = 62.0<br>altura = 1.65"] --- A2["calcularImc()"]
        end
        subgraph "objeto bruno"
            B1["peso = 98.5<br>altura = 1.78"] --- B2["calcularImc()"]
        end
    end
```

À esquerda, os dados ficam expostos e as funções ficam do lado de fora. À direita, cada objeto é um "pacote fechado" de dados + comportamento. Essa é a ideia central de toda a disciplina.

### Abstração: a primeira decisão de projeto

Ao criar a classe `Pessoa` para uma calculadora de IMC, escolhemos guardar **nome, peso e altura**, e mais nada. Uma pessoa real tem CPF, endereço, cor preferida... mas nada disso importa para calcular IMC.

**Abstrair é decidir o que entra no modelo e o que fica de fora**, guiado pelo problema que se quer resolver. A mesma "pessoa" seria modelada com outros atributos num sistema de RH (salário, cargo) ou num hospital (tipo sanguíneo, alergias). Não existe modelo certo universal: existe modelo adequado ao problema.

Você fará essa decisão em todos os exercícios dos próximos módulos.

### Os 4 pilares (apresentação rápida)

Guarde os nomes; cada um terá seu próprio módulo:

1. **Abstração**: modelar só o que importa para o problema (você acabou de ver).
2. **Encapsulamento**: o objeto protege seus dados e controla o acesso a eles (módulos 05 e 06).
3. **Herança**: classes reaproveitam e especializam outras classes (módulo 11).
4. **Polimorfismo**: o mesmo comando se comporta diferente conforme o objeto (módulos 12 e 14).

## Exemplo guiado

Na pasta [exemplo/](exemplo/) há uma calculadora de IMC escrita de três jeitos, em ordem de evolução:

| Etapa | Arquivo | Estilo |
| --- | --- | --- |
| 1 | [versao-procedural/app/ImcVariaveisSoltas.ts](exemplo/versao-procedural/app/ImcVariaveisSoltas.ts) | Procedural, com variáveis soltas |
| 2 | [versao-procedural/app/ImcComRegistros.ts](exemplo/versao-procedural/app/ImcComRegistros.ts) | Procedural, com registros tipados e funções |
| 3 | [versao-poo/app/App.ts](exemplo/versao-poo/app/App.ts) | Orientado a objetos, com a classe `Pessoa` |

Verifique e execute, na raiz do repositório:

```bash
npx tsc --noEmit
node modulo-02-por-que-poo/exemplo/versao-procedural/app/ImcVariaveisSoltas.ts
node modulo-02-por-que-poo/exemplo/versao-procedural/app/ImcComRegistros.ts
node modulo-02-por-que-poo/exemplo/versao-poo/app/App.ts
```

As três imprimem o mesmo resultado para Ana, Bruno e Carla. O que muda é **como o código está organizado**. Leia na ordem abaixo.

### 1. Variáveis soltas

Abra `ImcVariaveisSoltas.ts`. Para uma pessoa, funciona. Para três, já são 12 variáveis (`nome1`, `peso1`, `altura1`, `imc1`, `nome2`...) e a mesma conta copiada três vezes. Com trinta pessoas, o código vira um nó, e não existe como escrever **uma** função que sirva a todas: ela não saberia "de quem" é o dado.

Você já sabe resolver isso. Foi exatamente o que fizemos no boletim do módulo 01.

### 2. Registros tipados e funções (a melhor versão procedural)

Abra os três arquivos desta etapa, nesta ordem (tipo primeiro, como sempre):

1. [types/Pessoa.ts](exemplo/versao-procedural/types/Pessoa.ts): uma `interface` com `nome`, `peso` e `altura`. Só descreve dados.
2. [util/imc.ts](exemplo/versao-procedural/util/imc.ts): funções `calcularImc`, `classificarImc` e `descreverResultado`, que recebem uma `Pessoa`.
3. [app/ImcComRegistros.ts](exemplo/versao-procedural/app/ImcComRegistros.ts): cria uma lista de pessoas e percorre com `for...of`.

Está bom, não está? Escala para 30 pessoas sem nenhuma variável nova. **Este código é bom.** Agora execute o programa que mostra o que ainda dá errado:

```bash
node modulo-02-por-que-poo/exemplo/versao-procedural/app/ProblemasDoProcedural.ts
```

Saída:

```text
Ana: IMC 22.77 (peso normal)
Ana: IMC -22.77 (abaixo do peso)
Zeca: IMC Infinity (obesidade)
```

O `tsc` não reclamou de nada e o `node` também não. Mesmo assim, o programa disse que um peso de **-62 kg** é "abaixo do peso" e que uma altura de **0 m** é "obesidade". Os tipos garantem que `peso` é um `number`, mas não garantem que é um número que faça sentido.

Os problemas que sobram, mesmo com o código bem escrito:

| Problema | Por que acontece |
| --- | --- |
| Qualquer parte do programa deixa o dado inválido | O registro é aberto: `ana.peso = -62` é permitido |
| Nada impede de **criar** um registro inválido | `{ nome: "Zeca", peso: 80, altura: 0 }` respeita o tipo `Pessoa` |
| Dados e funções vivem separados | Quem lê `types/Pessoa.ts` não descobre que existem `calcularImc` e `classificarImc` |
| A pessoa viaja como argumento | Toda chamada repete `(pessoa)`, e nada liga a função ao tipo certo |

### 3. Orientado a objetos

Abra [versao-poo/model/Pessoa.ts](exemplo/versao-poo/model/Pessoa.ts). A mudança de mentalidade:

- Peso e altura deixam de ser campos abertos de um registro e viram **atributos** da classe `Pessoa`, marcados como `private`.
- `calcularImc()` deixa de ser uma função que recebe a pessoa e vira um **método**: a pessoa calcula o *próprio* IMC.
- Precisamos de dez pessoas? `new Pessoa(...)` dez vezes. Cada objeto carrega seus dados.
- Agora existe **um lugar certo** para a regra "peso e altura precisam ser positivos": o construtor da classe. (A validação de verdade chega nos módulos 04 a 06. A classe deste módulo ainda não valida nada.)

Veja o que o `tsc` faz com a tentativa de repetir o problema 1 contra a classe:

```ts
const ana = new Pessoa("Ana", 62.0, 1.65);
ana.peso = -62;   // TS2341: Property 'peso' is private and only accessible within class 'Pessoa'.
ana.nome = "X";   // TS2540: Cannot assign to 'nome' because it is a read-only property.
```

> **Atenção:** `private` é uma regra do `tsc`, não do Node. Como os tipos desaparecem na execução, um `ana.peso = -62` ignorado pelo `tsc` ainda funcionaria no `node`. Isso é assunto do [módulo 05](../modulo-05-encapsulamento/), onde você vai conhecer a alternativa que o próprio JavaScript garante em tempo de execução.

Experimente: acrescente uma quarta pessoa nas três versões e conte quantas linhas você precisou escrever ou copiar em cada uma.

### Para discutir em aula

- A versão procedural é "errada"? (Dica: não. A questão é escala, proteção dos dados e manutenção.)
- Que atributos você escolheria para uma classe `Pessoa` de um app de banco? E de uma rede social?
- O `tsc` já nos protege de muita coisa. Que tipo de erro ele **não** consegue pegar, e quem deveria pegar?

## Exercícios

1. [EXERCICIO-01-prevendo-o-no.md](exercicios/EXERCICIO-01-prevendo-o-no.md) (fixação): prever no papel o que ainda dá errado no estilo procedural bem escrito e depois testar.
2. [EXERCICIO-02-identificando-abstracao.md](exercicios/EXERCICIO-02-identificando-abstracao.md) (aplicação): decidir o que entra e o que fica de fora do modelo em três domínios diferentes.
3. [EXERCICIO-03-os-4-pilares.md](exercicios/EXERCICIO-03-os-4-pilares.md) (desafio): reconhecer os 4 pilares na descrição de um sistema, antes mesmo de escrever código.

## Auto-avaliação

- [ ] Consigo explicar com minhas palavras o que a versão com registros tipados ainda não resolve
- [ ] Consigo apontar no código onde os dados e o comportamento "se juntaram"
- [ ] Sei dizer o que foi abstraído (deixado de fora) na classe `Pessoa`
- [ ] Decorei os nomes dos 4 pilares

## Erros comuns

Neste módulo os erros não são de compilação, são de entendimento. E eles atrapalham os módulos seguintes:

| Erro | O que está acontecendo |
| --- | --- |
| Confundir classe com objeto | A classe é a **planta**; o objeto é a **casa construída**. Um `new` = uma casa. Duas casas com a mesma planta são objetos diferentes |
| Achar que POO é sempre melhor | Para um script de 20 linhas, procedural é mais direto. POO paga o próprio custo quando o programa cresce e passa a ter muitas "coisas" iguais com dados diferentes e regras a proteger |
| Achar que `interface` já é POO | Uma `interface` só descreve a forma dos dados. Sem o comportamento junto e sem proteção dos dados, continua sendo estilo procedural |
| Traduzir "objeto" por "coisa física" | Um objeto pode ser um `Pedido`, uma `Reserva`, um `Pagamento`. Nada disso se pega com a mão |
| Achar que abstrair é "simplificar sempre" | Abstrair é escolher **em função do problema**. Tirar o CPF é acerto num app de IMC e erro grave num sistema bancário |
| Passar direto para o módulo 03 sem rodar as três etapas | O resto da disciplina responde a uma pergunta que você não terá feito |

---

Anterior: [Módulo 01 — Tipos](../modulo-01-tipos/) | Próximo: [Módulo 03 — Classes e objetos](../modulo-03-classes-e-objetos/)
