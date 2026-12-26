# Módulo 10 — Igualdade de objetos

Uma pergunta parece boba até morder: **quando dois objetos são iguais?** Duas notas de 10 reais valem o mesmo, mas não são a mesma nota. Em programação essa diferença decide se o seu sistema cadastra a mesma pessoa duas vezes.

## Objetivos de aprendizagem

Ao final deste módulo você será capaz de:

- [ ] Explicar o que é uma referência e o que `===` compara
- [ ] Escrever um método que compara objetos pela identidade do problema
- [ ] Evitar repetição com `some` ou com `Map` por chave
- [ ] Explicar como o TypeScript compara **tipos**

## Pré-requisitos

[Módulo 09](../modulo-09-entrada-e-menus/) concluído, e `Map` e `Set` do [módulo 08](../modulo-08-colecoes/).

## Conceito

### A variável guarda o endereço

Uma variável não guarda o objeto em si, guarda uma **referência**: o endereço dele. Atribuir copia o endereço, não o objeto.

```ts
const ana = new Aluno("001", "Ana");
const apelido = ana;                      // Mesmo objeto, dois nomes
const anaDeNovo = new Aluno("001", "Ana"); // Outro objeto, mesmos dados

ana === apelido;     // true
ana === anaDeNovo;   // false

apelido.nome = "Ana Paula";
ana.nome;            // "Ana Paula"
```

Para objetos, `===` pergunta "é o **mesmo** objeto?", nunca "tem os mesmos dados?". O mesmo vale quando você passa um objeto para uma função: ela recebe o endereço e pode alterar o original.

### Quem decide o que é igual é o seu problema

O JavaScript não tem como saber se dois alunos com o mesmo nome são a mesma pessoa. Você escreve a regra num método, escolhendo o que **identifica** o objeto:

```ts
mesmoAluno(outro: Aluno): boolean {
    return this.matricula === outro.matricula;
}
```

| Situação | O que comparar |
| --- | --- |
| O objeto tem um identificador (matrícula, ISBN, CPF) | Só o identificador |
| O objeto é um valor (ponto, data, dinheiro) | Todos os campos |

### As coleções não conhecem o seu método

`includes`, `indexOf`, `Set` e as chaves de um `Map` usam a mesma regra do `===`:

```ts
turma.includes(anaDeNovo);                       // false: outro objeto
turma.some((a) => a.mesmoAluno(anaDeNovo));      // true: usa a sua regra
new Set([ana, anaDeNovo]).size;                  // 2
```

Quando a identidade é um texto ou um número, use-o como chave de um `Map`. Textos e números são comparados pelo **conteúdo**, e a repetição fica impossível:

```ts
const porMatricula = new Map<string, Aluno>();
porMatricula.set(ana.matricula, ana);
porMatricula.set(anaDeNovo.matricula, anaDeNovo);   // Substitui, não duplica
porMatricula.size;                                  // 1
```

### Copiar um objeto

`{ ...ana }` espalha os campos num objeto comum. Parece uma cópia, mas não é um `Aluno`: não tem os métodos nem os `get`, e os campos chegam com os nomes internos (`_nome`). Para duplicar de verdade, crie outro com `new`.

### Para o tsc, o que vale é o formato

Há outra igualdade, a dos **tipos**. O TypeScript compara tipos pela **estrutura**: se um objeto tem tudo o que o tipo pede, ele serve, mesmo sem ter sido criado por aquela classe.

```ts
class Ponto {
    x = 0;
    y = 0;
}
const p: Ponto = { x: 3, y: 4 };    // Aceito: o formato bate
```

Isso se chama **tipagem estrutural**. Quando a classe tem campo `private`, só objetos dela passam, porque ninguém de fora consegue ter aquele campo. Para perguntar **na execução** se um objeto veio de uma classe, use `instanceof`:

```ts
p instanceof Ponto;   // false: foi escrito à mão
```

## Exemplo guiado

O código está em [exemplo/](exemplo/):

- [model/Aluno.ts](exemplo/model/Aluno.ts): `mesmoAluno` compara só a matrícula.
- [app/TesteIgualdade.ts](exemplo/app/TesteIgualdade.ts): referências, coleções, `Map` e a falsa cópia.

```bash
npx tsc --noEmit
node modulo-10-igualdade-de-objetos/exemplo/app/TesteIgualdade.ts
```

Roteiro de leitura:

1. Antes de rodar, preveja o resultado de cada `===` do bloco 1.
2. No bloco 3, explique por que `includes` e `some` discordam.
3. No bloco 6, repare no nome dos campos da "cópia".
4. Experimente: troque a regra de `mesmoAluno` para comparar o nome. Que problema aparece com duas pessoas homônimas?

### Experimente quebrar

| Sabotagem | O que acontece |
| --- | --- |
| Comparar um aluno com um texto: `ana === "001"` | `TS2367: This comparison appears to be unintentional because the types 'Aluno' and 'string' have no overlap.` |
| Passar o identificador no lugar do objeto: `ana.mesmoAluno("001")` | `TS2345: Argument of type 'string' is not assignable to parameter of type 'Aluno'.` |
| Chamar um método na cópia feita com `{ ...ana }` | `TS2339: Property 'mesmoAluno' does not exist on type '{ matricula: string; }'.` |
| Escrever o objeto à mão: `const a: Aluno = { matricula: "1", nome: "A" }` | `TS2739: Type '{ matricula: string; nome: string; }' is missing the following properties from type 'Aluno': _nome, mesmoAluno` |

## Exercícios

Crie cada solução em `minhas-solucoes/modulo-10/exNN/`.

1. [EXERCICIO-01-ponto.md](exercicios/EXERCICIO-01-ponto.md) (fixação): um objeto de valor, comparado campo a campo.
2. [EXERCICIO-02-livraria.md](exercicios/EXERCICIO-02-livraria.md) (aplicação): impedir livro repetido numa lista.
3. [EXERCICIO-03-lista-de-presenca.md](exercicios/EXERCICIO-03-lista-de-presenca.md) (desafio): `Map` para registrar e para limpar duplicatas.

## Auto-avaliação

- [ ] Sei explicar por que dois `new` com os mesmos dados não são `===`
- [ ] Sei escolher os campos que definem a identidade de um objeto
- [ ] Sei por que um `Set` de objetos não remove "repetidos"
- [ ] Sei a diferença entre o que o `tsc` aceita como tipo e o que o `instanceof` responde

## Erros comuns

| Erro | O que está acontecendo |
| --- | --- |
| Comparar objetos com `===` esperando comparar dados | Compara endereços. Escreva um método com a sua regra |
| `includes` não encontra um objeto com os mesmos dados | Ele usa `===`. Use `some` ou `find` |
| Usar o objeto como chave de `Map` e buscar com outro igual | `get` devolve `undefined`. Use o identificador como chave |
| Copiar com `{ ...objeto }` e chamar um método | O resultado não é da classe |
| Alterar um objeto recebido sem querer alterar o original | A função recebeu a referência, não uma cópia |

Este módulo fecha a fase Dados e interação. Antes de seguir, vale fazer a [revisão da fase](../revisoes/README.md), que mistura o que ela ensinou.

---

Anterior: [Módulo 09 — Entrada de dados e menus](../modulo-09-entrada-e-menus/) | Próximo: [Módulo 11 — Herança](../modulo-11-heranca/)
