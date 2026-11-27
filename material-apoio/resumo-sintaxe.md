# Resumo de sintaxe — cola rápida de POO em TypeScript

Consulta rápida da sintaxe usada nos módulos, na ordem em que aparece. Para os conceitos, veja o [GLOSSARIO](../GLOSSARIO.md); aqui é só o "como se escreve".

> Esta cola cobre os módulos **00 a 04**, já convertidos. As seções dos demais módulos entram aqui conforme cada módulo for convertido.

## Verificar e executar (módulo 00)

```bash
npm install                        # uma vez so, na raiz
npx tsc --noEmit                   # VERIFICA os tipos (nao executa nada)
node caminho/do/Programa.ts        # EXECUTA (apaga os tipos, nao confere)
npm run verificar                  # verifica e roda todos os programas de entrada
```

Regra da trilha: **verifique antes de executar**.

## Variáveis, tipos e listas (módulo 01)

```ts
const nome: string = "Ana";          // texto
let idade: number = 20;              // qualquer numero (inteiro ou decimal)
const ativo: boolean = true;         // verdadeiro ou falso
const peso = 62.5;                   // tipo inferido: number

const notas: number[] = [8, 9, 7.5]; // lista tipada
notas.push(6);                       // adiciona no fim
notas.length;                        // quantidade
notas[0];                            // primeiro (indice comeca em 0)

for (const nota of notas) {          // percorre a lista
    console.log(nota);
}
```

`const` por padrão; `let` só quando o valor muda.

## Textos (módulo 01)

```ts
const msg = `Ola, ${nome}! Voce tem ${idade} anos.`;   // template literal
const media = 8.2345;
media.toFixed(1);                    // "8.2" (texto com 1 casa decimal)
```

## Funções com tipos (módulo 01)

```ts
function calcularMedia(notas: number[]): number {      // parametros e retorno tipados
    let soma = 0;
    for (const nota of notas) {
        soma += nota;
    }
    return soma / notas.length;
}

function avisar(texto: string): void {                 // void = nao devolve nada
    console.log(texto);
}
```

## interface, tipo opcional e `readonly` (módulo 01)

```ts
export interface Aluno {
    readonly nome: string;           // so recebe valor na criacao
    notas: number[];
    observacao?: string;             // opcional: string | undefined
}

const ana: Aluno = { nome: "Ana", notas: [8, 9, 7.5] };

if (ana.observacao !== undefined) {  // checar antes de usar
    console.log(ana.observacao);
}
console.log(ana.observacao ?? "sem observacao");   // valor padrao com ??
```

## União literal (módulo 01)

```ts
export type Situacao = "aprovado" | "recuperacao" | "reprovado";

let s: Situacao = "aprovado";        // "aprovada" seria erro de tipo
```

## Um tipo por arquivo, importando com `import type` (módulo 01)

```ts
// types/Aluno.ts
export interface Aluno { /* ... */ }

// util/boletim.ts
import type { Aluno } from "../types/Aluno.ts";   // tipo: import type + extensao .ts
import { calcularMedia } from "./outro.ts";       // valor (funcao, classe): import normal
```

Receita: `types/` (descrever) → `util/` ou `model/` (funções e classes) → `app/` (programa que executa).

## Comparar valores

```ts
a === b          // igualdade (use sempre ===, nunca ==)
a !== b          // diferente
```

## Classe, atributos, construtor e `new` (módulo 03)

```ts
// model/Pessoa.ts
export class Pessoa {
    private nome: string;                    // atributos tipados, no topo
    private idade: number;

    constructor(nome: string, idade: number) {   // sempre "constructor"
        this.nome = nome;                    // this = este objeto (obrigatorio)
        this.idade = idade;
    }

    fazerAniversario(): void {               // metodo: sem "function"
        this.idade = this.idade + 1;         // this. tambem nos metodos
    }
}
```

```ts
// app/Teste.ts
import { Pessoa } from "../model/Pessoa.ts";

const ana = new Pessoa("Ana", 30);           // instanciar (new chama o constructor)
ana.fazerAniversario();                      // chamar metodo
```

Sem o atalho `constructor(private nome: string)`: o `tsconfig.json` da trilha o proíbe (`erasableSyntaxOnly`).

## Mais de um jeito de criar objetos (módulo 04)

Só existe **um** `constructor` com corpo por classe. Três ferramentas no lugar da sobrecarga do Java:

```ts
// 1. Parametro com valor padrao (o mais simples)
constructor(nome: string, idade: number, altura: number = 1.70) { /* ... */ }
constructor(largura: number = 1, altura: number = largura) { /* ... */ }  // padrao pode usar parametro anterior
constructor(nome: string, altura?: number) { this.altura = altura ?? 1.70; }  // opcional sem padrao

// 2. Assinaturas de sobrecarga + UMA implementacao
constructor(minutos: number);                       // assinatura (sem corpo, termina em ;)
constructor(horas: number, minutos: number);        // assinatura
constructor(horasOuMinutos: number, minutos?: number) {   // implementacao (invisivel para quem chama)
    /* ... */
}

// 3. Metodo estatico de fabrica (nome conta o que e criado)
private constructor(tipo: TipoDesconto, valor: number) { /* ... */ }   // so a classe usa
static fixo(valor: number): Desconto {
    return new Desconto("fixo", valor);
}
const d = Desconto.fixo(15);        // chamado pela CLASSE, nao por um objeto
```

Regras: parâmetro opcional vai sempre no fim; não existe `this(...)` para encadear construtores; `10` e `10.0` são o mesmo `number`, então não dá para sobrecarregar por `int` x `double`.

## Quando o `tsc` reclama (módulos 00 a 04)

| Código | Mensagem (resumo) | Causa comum |
| --- | --- | --- |
| `TS2322` | Type X is not assignable to type Y | Valor de tipo errado numa variável ou campo |
| `TS2339` | Property X does not exist on type Y | Nome de campo ou método errado |
| `TS2540` | Cannot assign to X because it is a read-only property | Mudou um campo `readonly` |
| `TS2554` | Expected N arguments, but got M | Argumentos a mais ou a menos na chamada |
| `TS2564` | Property X has no initializer | Atributo sem valor ao fim do construtor |
| `TS2663` | Cannot find name X. Did you mean the instance member this.X? | Faltou o `this.` |
| `TS2348` | Value of type typeof X is not callable | Faltou o `new` |
| `TS2341` | Property X is private | Acessou atributo `private` fora da classe |
| `TS2454` | Variable X is used before being assigned | Usou variável antes de dar valor |
| `TS18048` | X is possibly undefined | Usou campo opcional sem checar |
| `TS1484` | X is a type and must be imported using a type-only import | Faltou `import type` |
| `TS1294` | This syntax is not allowed when erasableSyntaxOnly is enabled | Usou `enum`, `namespace` ou atalho de construtor |
| `TS2835` | Relative import paths need explicit file extensions | Faltou o `.ts` no `import` (ignore a sugestão de `.js`) |
| `TS2392` | Multiple constructor implementations are not allowed | Dois `constructor` com corpo na mesma classe |
| `TS1016` | A required parameter cannot follow an optional parameter | Parâmetro obrigatório depois de um opcional |
| `TS2394` | This overload signature is not compatible with its implementation signature | Implementação incompatível com uma assinatura de sobrecarga |
| `TS2390` | Constructor implementation is missing | Assinaturas de sobrecarga sem a implementação |
| `TS2576` | Property X does not exist on type Y. Did you mean to access the static member | Chamou método `static` pelo objeto em vez da classe |
| `TS2673` | Constructor of class X is private | `new` fora da classe com `private constructor` |
| `TS2349` | This expression is not callable | Tentou `this(...)`, que não existe em TypeScript |

## Seções dos próximos módulos

Encapsulamento, validação, `static`, coleções, entrada de dados, igualdade, herança, polimorfismo, abstração, interfaces e exceções serão adicionados conforme os módulos 05 a 15 forem convertidos.
