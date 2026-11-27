# Gabarito — Prevendo o que o procedural não impede

O programa completo está em [app/TesteRegistrosInvalidos.ts](app/TesteRegistrosInvalidos.ts).

## Parte 1: previsão

1. **O `tsc` não reclama de nada.** Todos os literais respeitam o tipo `Pessoa`: `peso` e `altura` são `number`, e `0`, `175` e `1.8` são números. O tipo não diz nada sobre o que é um número **razoável**.
2. Saída:

```text
Duda: IMC 22.86 (peso normal)
Edu: IMC 0.00 (abaixo do peso)
Fabi: IMC Infinity (obesidade)
Gil: IMC 0.00 (abaixo do peso)
Gil: IMC 22.86 (peso normal)
```

Explicando as contas que costumam gerar dúvida:

- **Edu:** `0 / (1.8 * 1.8)` é `0`. Um peso zero não é um erro para o JavaScript.
- **Fabi:** `60 / (0 * 0)` é `60 / 0`. Em JavaScript, dividir por zero **não dá erro**: dá `Infinity` (diferente do Java com `int`, mas igual ao Java com `double`). Como `Infinity` não é menor que 30, a classificação cai no `else` e vira "obesidade".
- **Gil:** `70 / (175 * 175)` é `0.0022...`, que o `toFixed(2)` arredonda para `0.00`. Depois de a altura ser corrigida para `1.75`, a conta passa a dar o mesmo resultado da Duda.

## Parte 3: reflexão

3. O erro entrou **na criação do registro** (`altura: 175`). Quem poderia ter evitado: um código que verificasse o valor na hora de criar. Nem o `tsc` nem o `node` têm como saber que `175` é centímetros.
4. Três caminhos:
   - **Criação:** `{ nome: "Fabi", peso: 60, altura: 0 }`.
   - **Alteração posterior:** `gil.altura = -3`, já que `peso` e `altura` não são `readonly` (e mesmo que fossem, a criação continuaria livre).
   - **Unidade errada:** `altura: 175` (centímetros no lugar de metros). Valor positivo, tipo correto, significado errado.
5. Uma função `criarPessoa` que valida resolve **para quem a usar**. Mas o `tsc` aceita o literal porque `Pessoa` é só uma descrição de forma: qualquer objeto com `nome`, `peso` e `altura` "é" uma `Pessoa`. Nada obriga o programador a passar pela função, e nada avisa quando ele esquece.
6. Numa classe, o **construtor é o único caminho** para criar o objeto (`new Pessoa(...)`). Se a validação estiver lá, não existe jeito de ter uma `Pessoa` sem ter passado por ela. É isso que os módulos 04 a 06 vão construir.
