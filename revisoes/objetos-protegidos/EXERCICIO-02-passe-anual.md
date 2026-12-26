# Revisão 2 — O passe anual (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | encapsulamento com `#campo`, validação (inclusive `NaN`), classe utilitária `static` |

## Objetivo

Fazer um objeto que não aceita nascer nem ficar inválido, com as regras em um lugar só.

## Requisitos

### Classe Regras (pasta `util/`)

Só membros `static`:

- `nomeValido(nome: string)`: não pode ser vazio nem só espaços.
- `quantidadeValida(n: number)`: inteiro maior que zero.

### Classe PasseAnual (pasta `model/`)

- Campos `#titular` (começa em `"Sem nome"`) e `#visitas` (começa em zero).
- O construtor recebe o nome e passa pelo `set titular`.
- `set titular`: recusa nome inválido com mensagem.
- `creditar(n)`: soma visitas válidas.
- `usar(n): boolean`: desconta; recusa valor inválido ou maior que o saldo.
- `get titular`, `get visitas` e `toString()`. Sem `set visitas`.

### Programa TestePasse (pasta `app/`)

1. Crie um passe com nome `"   "` e outro para `"Lia"`.
2. No de Lia: credite 12, credite `NaN`, use 20 e depois 10.
3. Imprima os dois.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/objetos-protegidos/ex02/
  util/
    Regras.ts
  model/
    PasseAnual.ts
  app/
    TestePasse.ts
```

## Exemplo de saída

```text
Erro: nome invalido.
Erro: quantidade invalida: NaN
Erro: uso recusado: 20
Sem nome: 0 visita(s)
Lia: 2 visita(s)
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O saldo nunca fica negativo nem vira `NaN`
- [ ] As regras aparecem só em `Regras`
- [ ] Um nome recusado no construtor deixa o passe com `"Sem nome"`

## Dica

`Number.isInteger` já devolve `false` para `NaN`.

---

Gabarito: [ex02-passe-anual](../../gabaritos/revisoes/objetos-protegidos/ex02-passe-anual/), depois de tentar, não antes.

Pré-requisito: [Módulo 07 — static e classes utilitárias](../../modulo-07-static-e-classes-utilitarias/).
