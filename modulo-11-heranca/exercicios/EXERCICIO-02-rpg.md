# Exercício 02 — Personagens de RPG (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h30 | herança, `super`, `override`, `protected` |

## Objetivo

Construir uma hierarquia de personagens em que a regra da vida mora num lugar só e a classe filha não consegue burlá-la.

## Requisitos

### Classe Personagem (pasta `model/`)

- `readonly nome`, `classe` e `nivel`.
- Vida privada, começando em 100, com `get vida`.
- `protected alterarVida(variacao: number)`: soma a variação mantendo a vida entre 0 e 100.
- `atacar(dano: number)`: o personagem sofre o dano. Recusa dano menor ou igual a zero.
- `descansar(horas: number)`: recupera 5 por hora. Recusa horas menores ou iguais a zero.
- `usarHabilidade()` e `exibirInfo()`.

### Classe Guerreiro (pasta `model/`)

- Estende `Personagem`. O construtor recebe nome, nível, arma e armadura; a classe é sempre "Guerreiro".
- Sobrescreve `usarHabilidade()`, `atacar()` (mensagem própria e depois a da mãe) e `exibirInfo()`.
- `defender()`: perde 10 de vida.
- `berrar()`.

### Programa TestePersonagens (pasta `app/`)

1. Teste um personagem genérico.
2. Teste um guerreiro.
3. Chame os métodos que só o guerreiro tem.
4. Guarde um guerreiro numa variável do tipo `Personagem`, chame `usarHabilidade()` e escreva num comentário qual versão rodou.

## Estrutura de pastas

```text
minhas-solucoes/modulo-11/ex02/
  model/
    Personagem.ts
    Guerreiro.ts
  app/
    TestePersonagens.ts
```

## Exemplo de saída

```text
1. Um personagem generico:
Nome: Merlin
Classe: Mago
Nivel: 10
Vida: 100
Merlin sofreu 20 de dano, vida restante: 80
Merlin descansou por 4 horas, vida atual: 100
O personagem esta usando uma habilidade!

2. Um guerreiro:
Nome: Conan
Classe: Guerreiro
Nivel: 8
Vida: 100
Arma: Espada de Ferro
Armadura: Equipada
Guerreiro Conan esta sendo atacado...
Conan sofreu 15 de dano, vida restante: 85
Golpe devastador!

3. So o guerreiro faz:
Conan esta defendendo! Vida: 75
O guerreiro esta berrando de raiva!

4. Guerreiro guardado como Personagem:
Golpe devastador!
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] O limite entre 0 e 100 está escrito uma única vez
- [ ] `atacar` do guerreiro não repete a conta da vida
- [ ] O campo da vida continua `private`

## Dica

`Math.min` e `Math.max` juntos prendem um número dentro de um intervalo.

---

Gabarito: [gabaritos/modulo-11/ex02-rpg/](../../gabaritos/modulo-11/ex02-rpg/), depois de tentar, não antes.
