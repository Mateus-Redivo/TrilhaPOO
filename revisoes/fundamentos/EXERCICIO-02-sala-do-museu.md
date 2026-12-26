# Revisão 2 — A sala do museu (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 45 min | classe, objeto, construtor, `this`, estado que muda |

## Objetivo

Transformar dados soltos em um objeto que cuida do próprio estado.

## Requisitos

### Classe Sala (pasta `model/`)

- Atributos: `nome`, `capacidade`, `visitantes` (começa em zero).
- `vagas(): number`
- `entrar(quantidade: number): boolean`: recusa, sem mudar nada, quantidade menor ou igual a zero ou maior que as vagas.
- `sair(quantidade: number): boolean`: não sai mais gente do que está dentro.

### Programa TesteSala (pasta `app/`)

1. Crie a sala "Azul" (30) e a sala "Ocre" (8).
2. Na Azul, entre com 25 e tente entrar com 10. Na Ocre, entre com 3.
3. Na Azul, saia com 5; na Ocre, tente sair com 4.
4. Imprima o resultado de cada passo e as vagas no fim.

## Estrutura de pastas

```text
minhas-solucoes/revisoes/fundamentos/ex02/
  model/
    Sala.ts
  app/
    TesteSala.ts
```

## Exemplo de saída

```text
Azul entra 25: true
Azul entra 10: false
Ocre entra 3: true
Azul sai 5: true
Ocre sai 4: false
Vagas na Azul: 10
Vagas na Ocre: 5
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O número de visitantes nunca fica negativo nem passa da capacidade
- [ ] Um pedido recusado não muda o estado
- [ ] As duas salas são independentes

## Dica

Trate primeiro o caso recusado e saia com `return false`.

---

Gabarito: [ex02-sala-do-museu](../../gabaritos/revisoes/fundamentos/ex02-sala-do-museu/), depois de tentar, não antes.

Pré-requisito: [Módulo 03 — Classes e objetos](../../modulo-03-classes-e-objetos/).
