# Exercício 02 — Formas tridimensionais (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h | vários membros abstratos, `get` abstrato, `reduce` |

## Objetivo

Usar uma lista polimórfica para calcular um total sobre formas diferentes.

## Requisitos

### Classe abstrata FormaTridimensional (pasta `model/`)

- `abstract get nome()`, `abstract volume()` e `abstract areaDaSuperficie()`.
- `exibirInfo()` concreto, chamando os três.

### Classes concretas (pasta `model/`)

| Classe | Volume | Área da superfície |
| --- | --- | --- |
| `Cubo(lado)` | lado³ | 6 · lado² |
| `Esfera(raio)` | 4/3 · π · raio³ | 4 · π · raio² |
| `Cilindro(raio, altura)` | π · raio² · altura | 2 · π · raio · (raio + altura) |

### Programa TesteFormas3D (pasta `app/`)

1. Monte uma lista com `Cubo(3)`, `Esfera(2)` e `Cilindro(2, 5)`.
2. Exiba as informações de cada uma.
3. Some o volume de todas com `reduce`.

## Estrutura de pastas

```text
minhas-solucoes/modulo-13/ex02/
  model/
    FormaTridimensional.ts
    Cubo.ts
    Esfera.ts
    Cilindro.ts
  app/
    TesteFormas3D.ts
```

## Exemplo de saída

```text
Cubo | volume: 27.00 | area: 54.00
Esfera | volume: 33.51 | area: 50.27
Cilindro | volume: 62.83 | area: 87.96

Volume total: 123.34
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] As três filhas implementam os três membros com `override`
- [ ] Não há `instanceof`

## Dica

O operador `**` é a potência. Uma filha de classe sem construtor ainda precisa chamar `super()` se escrever o próprio.

---

Gabarito: [gabaritos/modulo-13/ex02-formas-tridimensionais/](../../gabaritos/modulo-13/ex02-formas-tridimensionais/), depois de tentar, não antes.
