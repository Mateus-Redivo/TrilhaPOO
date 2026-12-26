# Revisão 2 — O cartão fidelidade (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | encapsulamento, validação no construtor e nos métodos, classe utilitária `static` |

## Objetivo

Fazer um objeto que não aceita nascer nem ficar inválido, com as regras escritas em um lugar só.

## Requisitos

### Classe Regras (pacote `util`)

Classe utilitária, com construtor privado:

- `static boolean nomeValido(String nome)`: não pode ser `null` nem só espaços.
- `static boolean pontosValidos(int pontos)`: maior que zero.

### Classe CartaoFidelidade (pacote `model`)

- Atributos privados: `titular` (começa como `"Sem nome"`) e `pontos` (começa em zero).
- Construtor que recebe o nome e passa por `setTitular`.
- `setTitular(String titular)`: recusa nome inválido com mensagem.
- `acumular(int pontos)`: soma pontos válidos.
- `resgatar(int pontos)`: desconta e devolve `true`; recusa valor inválido ou maior que o saldo e devolve `false`.
- Getters. Não crie `setPontos`.
- `toString()` no formato do exemplo.

### Classe TesteCartao (pacote `app`)

1. Crie um cartão com o nome `"   "` e outro para `"Lia"`.
2. No de Lia: acumule 120, acumule -50, resgate 200 e depois 100.
3. Imprima os dois cartões no fim.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/objetos-protegidos/ex02/
  util/
    Regras.java
  model/
    CartaoFidelidade.java
  app/
    TesteCartao.java
```

## Exemplo de saída

```text
Erro: nome invalido.
Erro: pontos invalidos: -50
Erro: resgate recusado: 200
Sem nome: 0 ponto(s)
Lia: 20 ponto(s)
```

## Critérios de aceitação

- [ ] Os pontos nunca ficam negativos
- [ ] As regras aparecem só em `Regras`
- [ ] Não existe `setPontos`
- [ ] Um nome recusado no construtor deixa o cartão com `"Sem nome"`

## Dica

Antes do `setTitular` no construtor, dê ao atributo um valor seguro. Se o nome for recusado, é ele que fica.

---

Gabarito: [ex02-cartao-fidelidade](../../gabaritos/revisoes/objetos-protegidos/ex02-cartao-fidelidade/), depois de tentar, não antes.

Pré-requisito: [Módulo 06 — static e classes utilitárias](../../modulo-06-static-e-classes-utilitarias/).
