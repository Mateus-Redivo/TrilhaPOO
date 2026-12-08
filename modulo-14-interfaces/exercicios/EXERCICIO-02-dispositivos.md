# Exercício 02 — Dispositivos inteligentes (aplicação)

| Nível | Tempo estimado | Conceitos |
| --- | --- | --- |
| 2 de 3 | 1h30 | múltiplas interfaces, função que recebe uma interface |

## Objetivo

Modelar capacidades como interfaces e escrever um comportamento que serve a qualquer classe que as tenha.

## Requisitos

### Interfaces (pasta `types/`)

- `Conectavel`: `readonly nome`, `readonly rede: string | undefined`, `conectar(rede)`, `desconectar()`.
- `Carregavel`: `readonly nome`, `readonly bateria: number` (0 a 100), `carregar(minutos)`.

### Classes (pasta `model/`)

| Classe | Contratos | Bateria |
| --- | --- | --- |
| `Smartphone` | os dois | começa em 50, ganha 1% por minuto |
| `SmartTv` | `Conectavel` | não tem |
| `FoneBluetooth` | `Carregavel` | começa em 20, ganha 2% por minuto |

Recuse rede com nome vazio e minutos menores ou iguais a zero.

### Função reconectar (arquivo `app/reconectar.ts`)

- `reconectar(aparelho: Conectavel)`: desconecta e conecta de novo na mesma rede; avisa se não estava conectado.

### Programa TesteDispositivos (pasta `app/`)

1. Conecte todos os conectáveis à rede `LabPOO` num laço.
2. Carregue todos os carregáveis por 30 minutos num laço, mostrando a bateria.
3. Reconecte a TV, tente conectar o celular numa rede vazia e carregar o fone por -5.

## Estrutura de pastas

```text
minhas-solucoes/modulo-14/ex02/
  types/
    Conectavel.ts
    Carregavel.ts
  model/
    Smartphone.ts
    SmartTv.ts
    FoneBluetooth.ts
  app/
    reconectar.ts
    TesteDispositivos.ts
```

## Exemplo de saída

```text
Smartphone Galaxy conectado a rede LabPOO.
SmartTv 55pol conectada a rede LabPOO.

Carregando por 30 minutos...
Smartphone Galaxy: bateria 80%
Fone JBL: bateria 80%

SmartTv 55pol conectada a rede LabPOO.
Nome de rede vazio
Minutos devem ser maiores que zero
```

## Critérios de aceitação

- [ ] `npx tsc --noEmit` passa sem erros e o programa executa com `node`
- [ ] Não há herança entre as três classes
- [ ] A bateria nunca passa de 100
- [ ] `reconectar` não conhece nenhuma classe concreta

## Dica

Guarde `aparelho.rede` numa constante antes de desconectar.

---

Gabarito: [gabaritos/modulo-14/ex02-dispositivos/](../../gabaritos/modulo-14/ex02-dispositivos/), depois de tentar, não antes.
