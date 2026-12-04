# Exercício 01 — Cartão de visita (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 15 min | `console.log`, comentários, verificar e executar |

## Objetivo

Escrever, do zero, o seu primeiro programa TypeScript e conseguir verificá-lo e executá-lo pelo terminal, sem copiar o `OlaTurma.ts` do módulo.

## Requisitos

1. Crie um arquivo chamado `CartaoDeVisita.ts` dentro de `minhas-solucoes/modulo-00/`.
2. O programa deve mostrar na tela: seu nome, sua cidade e uma frase sobre por que você está estudando programação.
3. Use uma linha em branco (`console.log();`) para separar o nome do resto.
4. Escreva pelo menos um comentário explicando alguma escolha sua: não vale comentar o óbvio.
5. Verifique e execute **pelo terminal**, na raiz do repositório, com `npx tsc --noEmit` e `node minhas-solucoes/modulo-00/CartaoDeVisita.ts`.

## Estrutura de pastas

```text
minhas-solucoes/modulo-00/
  CartaoDeVisita.ts
```

## Exemplo de saída

```text
=================================
Maria Oliveira

Cidade: Cascavel - PR
Estudo TypeScript para conseguir minha primeira vaga como desenvolvedora.
=================================
```

O conteúdo é seu; o formato pode variar. O que não pode faltar são as três informações e a linha em branco.

## Critérios de aceitação

- [ ] O arquivo se chama `CartaoDeVisita.ts` e o `npx tsc --noEmit` passa sem nenhum erro
- [ ] Aparecem nome, cidade e o motivo de estudar
- [ ] Existe pelo menos um `console.log();` vazio separando blocos
- [ ] Existe pelo menos um comentário, e ele explica algo não óbvio
- [ ] Você verificou (`tsc`) e executou (`node`) pelo terminal ao menos uma vez

## Dica

Se o `tsc` reclamar, confira se cada aspa e cada parêntese que você abriu foi fechado. Corrija sempre o primeiro erro da lista e rode de novo.

## Desafio extra (opcional)

Provoque um erro de propósito: apague um `)`, por exemplo. Anote em um comentário qual linha o `tsc` apontou e qual foi a mensagem. Depois conserte.

---

Gabarito: [gabaritos/modulo-00/ex01-cartao-de-visita/](../../gabaritos/modulo-00/ex01-cartao-de-visita/), depois de tentar, não antes.
