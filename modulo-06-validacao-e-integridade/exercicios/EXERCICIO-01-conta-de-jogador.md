# Exercício 01 — Conta de jogador (fixação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 1 de 3 | 1h | validação em setters e construtor, o que o tipo não garante |

## Objetivo

Construir uma classe impossível de corromper: não importa o que o código externo tente, o objeto `Jogador` nunca fica com dados inválidos.

## Requisitos

### Classe Jogador (pasta `model/`)

Campos (todos `private`, com `_`), cada um já com um valor seguro de partida:

- `_apelido` (`string`), regras: não vazio, sem espaços, entre 3 e 16 caracteres
- `_nivel` (`number`), regras: inteiro entre 1 e 100
- `_pontuacao` (`number`), regras: inteira e nunca negativa

Construtor:

- Recebe `apelido` e `nivel`; `_pontuacao` começa em 0.
- Deve validar os parâmetros passando pelos próprios setters (`this.apelido = apelido`), mesmo padrão do exemplo guiado do módulo.

Acessores e métodos:

- Getters para os três campos; setters com validação para `apelido` e `nivel` (a regra fica dentro do próprio setter, sem classe auxiliar). A pontuação **não** tem setter: só muda pelos métodos abaixo.
- `ganharPontos(pontos: number)`: só aceita inteiros positivos
- `perderPontos(pontos: number)`: só aceita inteiros positivos e não deixa a pontuação ficar negativa (trava em 0)
- `subirNivel()`: incrementa o nível, respeitando o máximo de 100
- `toString()`

### Programa TesteJogador (pasta `app/`)

Roteiro de ataque: tente corromper o objeto de todas as formas.

1. Crie um jogador válido e imprima.
2. Tente: apelido vazio, apelido com espaço, apelido de 2 letras.
3. Tente: nível 0, nível 101, nível `NaN`, nível `3.5`, ganhar `-50` pontos.
4. Faça o jogador perder mais pontos do que tem.
5. Crie um segundo jogador com apelido vazio e nível 500, direto pelo construtor, e imprima: ele deve nascer com os valores seguros.
6. Imprima o primeiro jogador no final: ele deve estar íntegro, com os últimos valores VÁLIDOS.

## Estrutura de pastas

```text
minhas-solucoes/modulo-06/ex01/
  model/
    Jogador.ts
  app/
    TesteJogador.ts
```

## Exemplo de saída

```text
Jogador [apelido=Shadow, nivel=5, pontuacao=0]
Apelido invalido: nao pode ser vazio.
Apelido invalido: nao pode conter espacos.
Apelido invalido: deve ter entre 3 e 16 caracteres.
Nivel invalido: deve ser um inteiro entre 1 e 100.
Nivel invalido: deve ser um inteiro entre 1 e 100.
Nivel invalido: deve ser um inteiro entre 1 e 100.
Nivel invalido: deve ser um inteiro entre 1 e 100.
Pontos devem ser inteiros positivos.
Shadow perdeu 300 pontos (pontuacao travada em 0).
Apelido invalido: nao pode ser vazio.
Nivel invalido: deve ser um inteiro entre 1 e 100.
Jogador [apelido=Jogador, nivel=1, pontuacao=0]
Jogador [apelido=Shadow, nivel=5, pontuacao=0]
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] NENHUMA sequência de chamadas deixa o objeto com dado inválido (teste de verdade, inclusive com `NaN` e `3.5`)
- [ ] Cada regra de validação existe em um único lugar do código (dentro do setter correspondente)
- [ ] O construtor também valida, passando pelos setters em vez de escrever nos campos
- [ ] Os campos têm valor inicial seguro (sem ele, o `tsc` acusa `TS2564`)
- [ ] `jogador.pontuacao = 999` fora da classe é recusado pelo `tsc` (teste, leia a mensagem e apague)

## Dica

Escreva e teste um setter de cada vez. Para o apelido, procure o que fazem os métodos `trim` e `includes` de uma `string`. Para o nível, releia no módulo a tabela que apresenta o `Number.isInteger`.

---

Gabarito: [gabaritos/modulo-06/ex01-conta-de-jogador/](../../gabaritos/modulo-06/ex01-conta-de-jogador/), depois de tentar, não antes.
