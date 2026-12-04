# Exercício 02 — Polimorfismo no banco (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | método abstrato, polimorfismo, eliminação de instanceof |

## Objetivo

No roteiro de estudo do módulo você viu que `Banco.processarMensal` usa uma cadeia de `instanceof` para decidir o que fazer com cada conta. Este exercício elimina esse desenho.

## Requisitos

Trabalhe numa cópia do código de `exemplo/` e faça:

1. Transforme `Conta` em classe **abstrata** com um método abstrato `processarFimDeMes()`.
2. Implemente `processarFimDeMes()` em `ContaCorrente` (desconta a tarifa) e em `ContaPoupanca` (rende os juros), reaproveitando os métodos que já existem.
3. Reescreva `Banco.processarMensal(Conta conta)` para uma única linha, sem `instanceof`.
4. Adicione um método `processarTodas(List<Conta> contas)` ao `Banco`, que processa a lista inteira num laço polimórfico.
5. Prove a vitória: crie uma `ContaSalario` nova (sem tarifa e sem juros; `processarFimDeMes()` apenas informa que nada há a processar) e mostre que ela funciona no `processarTodas` **sem nenhuma alteração no Banco**.

### Atenção

- `Main` instancia `Conta` diretamente em algum lugar? Se sim, agora não compila mais: decida qual conta concreta faz sentido ali. Esse "quebrou, arruma" é parte do exercício: tornar uma classe abstrata é uma decisão com consequências.

## Estrutura de pastas

```text
model/
  Conta.java            (agora abstrata)
  ContaCorrente.java
  ContaPoupanca.java
  ContaSalario.java     (nova)
  Banco.java
util/
  Validacoes.java
app/
  Main.java
```

## Exemplo de saída (trecho)

Uma conta corrente (número 1) com R$ 100,00 e uma conta salário (número 2), antes e depois do fechamento do mês:

```text
Escolha uma opcao: 6

=== PROCESSAR OPERACOES MENSAIS ===
Conta salario 2: nada a processar no fim do mes.
Operacoes mensais processadas com sucesso!

Escolha uma opcao: 5

=== LISTA DE CONTAS ===
Conta Nº: 1, Titular: Ana, Saldo: R$ 87.1
Conta Nº: 2, Titular: Bia, Saldo: R$ 0.0
```

## Critérios de aceitação

- [ ] `Banco` não contém nenhum `instanceof`
- [ ] `ContaSalario` entrou no sistema sem alterar `Banco` nem `Conta`
- [ ] O menu do `Main` continua funcionando por completo
- [ ] Cada implementação de `processarFimDeMes()` reutiliza métodos existentes (nada de mexer em `saldo` na unha)

## Dica

Compile logo depois de tornar `Conta` abstrata: a lista de erros do compilador é o seu roteiro de tarefas.

---

Gabarito: [gabaritos/modulo-16/ex02-polimorfismo/](../../gabaritos/modulo-16/ex02-polimorfismo/), depois de tentar, não antes.
