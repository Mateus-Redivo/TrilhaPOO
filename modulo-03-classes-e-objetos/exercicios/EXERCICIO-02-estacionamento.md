# Exercício 02 — Estacionamento (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 45 min | duas classes interagindo, um objeto guardando outro como atributo |

## Objetivo

Praticar duas classes trabalhando juntas: uma delas guarda referências de objetos da outra e chama métodos neles. Ainda sem getters, sem setters, sem `toString()`.

## Requisitos

### Classe Vaga (pasta `model/`)

Atributos:

- `numero` (`number`)
- `ocupada` (`boolean`), inicia `false`
- `placaOcupante` (`string`), inicia vazia (`""`)

Construtor:

- Receba só o `numero`.

Métodos:

- `ocupar(placa: string)`: se a vaga já estiver ocupada, avisa e não faz nada; senão, marca `ocupada` como `true` e guarda a `placa`, imprimindo confirmação.
- `liberar()`: se a vaga já estiver livre, avisa e não faz nada; senão, marca `ocupada` como `false`, limpa `placaOcupante` e imprime confirmação.
- `exibirEstado()`: imprime o número da vaga, se está ocupada e, se estiver, a placa de quem ocupa.

### Classe Estacionamento (pasta `model/`)

Atributos:

- `nome` (`string`)
- três atributos do tipo `Vaga` (a classe que você acabou de criar é um tipo): `vaga1`, `vaga2`, `vaga3`

Construtor:

- Receba o `nome` do estacionamento e crie as três vagas dentro do próprio construtor, numeradas 1, 2 e 3 (`this.vaga1 = new Vaga(1);` e assim por diante). Importe `Vaga` com `import { Vaga } from "./Vaga.ts";`.

Métodos:

- `estacionarEm(numeroDaVaga: number, placa: string)`: descobre qual das três vagas tem esse número e chama `ocupar(placa)` nela; se o número não corresponder a nenhuma vaga, avisa.
- `liberarVaga(numeroDaVaga: number)`: mesma lógica, chamando `liberar()`.
- `exibirTodasAsVagas()`: chama `exibirEstado()` das três vagas, em ordem.

### Programa TesteEstacionamento (pasta `app/`)

1. Crie um `Estacionamento`.
2. Exiba todas as vagas (devem estar todas livres).
3. Estacione um carro na vaga 2.
4. Tente estacionar outro carro na vaga 2 de novo (deve avisar que já está ocupada).
5. Libere a vaga 2 e exiba todas as vagas de novo.

## Estrutura de pastas

```text
minhas-solucoes/modulo-03/ex02/
  model/
    Vaga.ts
    Estacionamento.ts
  app/
    TesteEstacionamento.ts
```

## Exemplo de saída (trecho)

```text
--- Estado inicial ---
Vaga 1: livre
Vaga 2: livre
Vaga 3: livre

Vaga 2 ocupada pela placa ABC1234.
Vaga 2 ja esta ocupada.

Vaga 2 liberada.
--- Estado final ---
Vaga 1: livre
Vaga 2: livre
Vaga 3: livre
```

## Critérios de aceitação

- [ ] `Estacionamento` cria suas três `Vaga` dentro do próprio construtor, sem o `TesteEstacionamento` precisar criar nenhuma `Vaga` diretamente
- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] `estacionarEm` numa vaga já ocupada não sobrescreve a placa, só avisa
- [ ] `liberarVaga` numa vaga já livre não quebra, só avisa
- [ ] Nenhum getter, setter ou `toString()` foi usado
- [ ] Todo atributo, parâmetro e retorno tem tipo declarado

## Dica

`Estacionamento` "tem" três `Vaga`: isso é um objeto guardando outros objetos como atributos, o mesmo tipo de relação que você vai ver com listas no [módulo 08](../../modulo-08-colecoes/), só que aqui são três variáveis nomeadas em vez de uma coleção.

---

Gabarito: [gabaritos/modulo-03/ex02-estacionamento/](../../gabaritos/modulo-03/ex02-estacionamento/), depois de tentar, não antes.
