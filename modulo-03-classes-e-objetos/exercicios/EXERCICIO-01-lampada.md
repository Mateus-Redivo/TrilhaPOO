# Exercício 01 — Lâmpada inteligente (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 30 min | classe, atributos tipados, construtor, métodos que mudam o estado do objeto |

## Objetivo

Criar sua primeira classe completa, sozinho, sem copiar do exemplo. Ainda sem getters, sem setters, sem `toString()`: só atributos, construtor e métodos, exatamente como visto no exemplo guiado.

## Requisitos

### Classe Lampada (pasta `model/`)

Atributos (cada um com o tipo declarado):

- `nome` (`string`), ex.: "Sala", "Quarto"
- `ligada` (`boolean`), inicia `false`
- `intensidade` (`number`), de 0 a 100, inicia em 0

Construtor:

- Receba só o `nome`. `ligada` e `intensidade` sempre começam em `false` e `0`.

Métodos (nenhum getter: quem quiser saber o estado da lâmpada chama `exibirEstado()`):

- `ligar()`: muda `ligada` para `true` e `intensidade` para 100; imprime confirmação
- `desligar()`: muda `ligada` para `false` e `intensidade` para 0; imprime confirmação
- `ajustarIntensidade(valor: number)`: só funciona se a lâmpada estiver ligada; troca `intensidade` pelo valor recebido; se a lâmpada estiver desligada, avisa que não dá para ajustar
- `exibirEstado()`: imprime nome, se está ligada e a intensidade atual, tudo numa linha

Todo método declara o tipo de retorno (`void` quando não devolve nada).

### Programa TesteLampada (pasta `app/`)

1. Crie 2 lâmpadas diferentes (ex.: "Sala" e "Quarto").
2. Ligue uma delas e exiba o estado das duas, provando que ligar uma não afeta a outra.
3. Ajuste a intensidade da lâmpada ligada.
4. Tente ajustar a intensidade da lâmpada que ainda está desligada.
5. Desligue as duas e exiba o estado final de ambas.

## Estrutura de pastas

```text
minhas-solucoes/modulo-03/ex01/
  model/
    Lampada.ts
  app/
    TesteLampada.ts
```

## Exemplo de saída

```text
Sala ligada. Intensidade: 100.
--- Estado apos ligar Sala ---
Lampada Sala: ligada, intensidade 100
Lampada Quarto: desligada, intensidade 0

Sala: intensidade ajustada para 40.
Quarto esta desligada, nao da para ajustar intensidade.

Sala desligada.
Quarto ja estava desligada.
--- Estado final ---
Lampada Sala: desligada, intensidade 0
Lampada Quarto: desligada, intensidade 0
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`, com a saída cobrindo os 5 passos do teste
- [ ] `ajustarIntensidade` recusa agir quando a lâmpada está desligada
- [ ] As duas lâmpadas nunca compartilham estado (mudar uma não muda a outra)
- [ ] Nenhum getter, setter ou `toString()` foi usado, ainda não é o momento (vem no [módulo 05](../../modulo-05-encapsulamento/))
- [ ] Todo atributo, parâmetro e retorno tem tipo declarado
- [ ] Estrutura de pastas `model`/`app` respeitada

## Dica

Se travar no `ajustarIntensidade`, pense em português antes do código: "SE a lampada estiver ligada, troca a intensidade; SENAO, avisa que nao da". E lembre: dentro da classe, todo atributo é acessado com `this.`.

---

Gabarito: [gabaritos/modulo-03/ex01-lampada/](../../gabaritos/modulo-03/ex01-lampada/), depois de tentar, não antes.
