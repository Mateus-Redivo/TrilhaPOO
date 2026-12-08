# Resumo de sintaxe: cola rápida de POO em TypeScript

Consulta rápida da sintaxe usada nos módulos, na ordem em que aparece. Para os conceitos, veja o [GLOSSARIO](../GLOSSARIO.md); aqui é só o "como se escreve".

> Esta cola cobre os módulos **00 a 17**, já convertidos. As seções dos demais módulos entram aqui conforme cada módulo for convertido.

## Verificar e executar (módulo 00)

```bash
npm install                        # Uma vez só, na raiz
npx tsc --noEmit                   # VERIFICA os tipos (não executa nada)
node caminho/do/Programa.ts        # EXECUTA (apaga os tipos, não confere)
npm run verificar                  # Verifica e roda todos os programas de entrada
```

Regra da trilha: **verifique antes de executar**.

## Variáveis, tipos e listas (módulo 01)

```ts
const nome: string = "Ana";          // Texto
let idade: number = 20;              // Qualquer número (inteiro ou decimal)
const ativo: boolean = true;         // Verdadeiro ou falso
const peso = 62.5;                   // Tipo inferido: number

const notas: number[] = [8, 9, 7.5]; // Lista tipada
notas.push(6);                       // Adiciona no fim
notas.length;                        // Quantidade
notas[0];                            // Primeiro (índice começa em 0)

for (const nota of notas) {          // Percorre a lista
    console.log(nota);
}
```

`const` por padrão; `let` só quando o valor muda.

## Textos (módulo 01)

```ts
const msg = `Ola, ${nome}! Voce tem ${idade} anos.`;   // Template literal
const media = 8.2345;
media.toFixed(1);                    // "8.2" (texto com 1 casa decimal)
```

## Funções com tipos (módulo 01)

```ts
function calcularMedia(notas: number[]): number {      // Parâmetros e retorno tipados
    let soma = 0;
    for (const nota of notas) {
        soma += nota;
    }
    return soma / notas.length;
}

function avisar(texto: string): void {                 // void = não devolve nada
    console.log(texto);
}
```

## interface, tipo opcional e `readonly` (módulo 01)

```ts
export interface Aluno {
    readonly nome: string;           // Só recebe valor na criação
    notas: number[];
    observacao?: string;             // Opcional: string | undefined
}

const ana: Aluno = { nome: "Ana", notas: [8, 9, 7.5] };

if (ana.observacao !== undefined) {  // Checar antes de usar
    console.log(ana.observacao);
}
console.log(ana.observacao ?? "sem observacao");   // Valor padrão com ??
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
import type { Aluno } from "../types/Aluno.ts";   // Tipo: import type + extensão .ts
import { calcularMedia } from "./outro.ts";       // Valor (função, classe): import normal
```

Receita: `types/` (descrever) → `util/` ou `model/` (funções e classes) → `app/` (programa que executa).

## Comparar valores

```ts
a === b          // Igualdade (use sempre ===, nunca ==)
a !== b          // Diferente
```

## Classe, atributos, construtor e `new` (módulo 03)

```ts
// model/Pessoa.ts
export class Pessoa {
    private nome: string;                    // Atributos tipados, no topo
    private idade: number;

    constructor(nome: string, idade: number) {   // Sempre "constructor"
        this.nome = nome;                    // this = este objeto (obrigatório)
        this.idade = idade;
    }

    fazerAniversario(): void {               // Método: sem "function"
        this.idade = this.idade + 1;         // this. também nos métodos
    }
}
```

```ts
// app/Teste.ts
import { Pessoa } from "../model/Pessoa.ts";

const ana = new Pessoa("Ana", 30);           // Instanciar (new chama o constructor)
ana.fazerAniversario();                      // Chamar método
```

Sem o atalho `constructor(private nome: string)`: o `tsconfig.json` da trilha o proíbe (`erasableSyntaxOnly`).

## Mais de um jeito de criar objetos (módulo 04)

Só existe **um** `constructor` com corpo por classe. Três ferramentas para oferecer mais de um jeito de criar:

```ts
// 1. Parâmetro com valor padrão (o mais simples)
constructor(nome: string, idade: number, altura: number = 1.70) { /* ... */ }
constructor(largura: number = 1, altura: number = largura) { /* ... */ }  // Padrão pode usar parâmetro anterior
constructor(nome: string, altura?: number) { this.altura = altura ?? 1.70; }  // Opcional sem padrão

// 2. Assinaturas de sobrecarga + UMA implementação
constructor(minutos: number);                       // Assinatura (sem corpo, termina em ;)
constructor(horas: number, minutos: number);        // Assinatura
constructor(horasOuMinutos: number, minutos?: number) {   // Implementação (invisível para quem chama)
    /* ... */
}

// 3. Método estático de fábrica (nome conta o que é criado)
private constructor(tipo: TipoDesconto, valor: number) { /* ... */ }   // Só a classe usa
static fixo(valor: number): Desconto {
    return new Desconto("fixo", valor);
}
const d = Desconto.fixo(15);        // Chamado pela CLASSE, não por um objeto
```

Regras: parâmetro opcional vai sempre no fim; não existe `this(...)` para encadear construtores; `10` e `10.0` são o mesmo `number`, então não dá para sobrecarregar por `int` x `double`.

## Encapsulamento: get, set, toString e `#` (módulo 05)

```ts
export class Pessoa {
    private _nome: string;                   // Campo guardado: private e com "_"
    private _idade: number;

    constructor(nome: string, idade: number) {
        this._nome = nome;
        this._idade = idade;
    }

    get nome(): string {                     // Lido como atributo: pessoa.nome
        return this._nome;
    }
    set nome(novoNome: string) {             // Escrito como atributo: pessoa.nome = "Ana"
        this._nome = novoNome;
    }

    get idade(): number {                    // Sem "set idade": só leitura
        return this._idade;
    }

    get dobroDaIdade(): number {             // Getter que CALCULA (não existe campo guardado)
        return this._idade * 2;
    }

    toString(): string {                     // Sem "override": a classe não tem extends
        return `Pessoa [nome=${this._nome}, idade=${this._idade}]`;
    }
}
```

```ts
console.log(`${pessoa}`);          // Chama o toString()
console.log("x: " + pessoa);       // Chama o toString()
console.log(String(pessoa));       // Chama o toString()
console.log(pessoa);               // NÃO chama: mostra os campos guardados
```

```ts
class Conta {
    #saldo: number = 0;              // "private" garantido pelo JavaScript, na execução
    get saldo(): number {            // Sem conflito de nome: o campo é "#saldo"
        return this.#saldo;
    }
}
```

`private` e só do `tsc` (`conta["_saldo"]` passa); `#` vale na execução, mas não tem versão `protected`. A trilha usa `private`.

## Validação nos setters (módulo 06)

```ts
export class Pessoa {
    private _idade: number = 0;                  // Valor seguro de partida (evita TS2564)

    constructor(idade: number) {
        this.idade = idade;                      // SEM o "_": passa pelo setter e valida
    }

    set idade(novaIdade: number) {
        if (!Number.isInteger(novaIdade) || novaIdade < 0 || novaIdade > 150) {
            console.log(`Erro: idade invalida: ${novaIdade}`);
            return;                              // Recusa: o campo não muda (set não devolve valor)
        }
        this._idade = novaIdade;
    }
}
```

| Preciso conferir | Use |
| --- | --- |
| Inteiro (barra `NaN`, `Infinity`, `30.5`) | `Number.isInteger(x)` |
| Número finito (barra `NaN` e `Infinity`) | `Number.isFinite(x)` |
| Texto vazio, ignorando espaços | `texto.trim() === ""` |
| Texto com algum dígito | `/\d/.test(texto)` |

`NaN < 0` e `NaN > 150` são ambos `false`: só comparar limites deixa o `NaN` passar.

## static, constantes e `as const` (módulo 07)

```ts
export class Validacoes {
    static readonly IDADE_MAXIMA = 150;      // Constante da classe
    private static _total: number = 0;       // Estado compartilhado

    private constructor() {}                 // Classe utilitária

    static idadeValida(idade: number): boolean {
        return idade <= Validacoes.IDADE_MAXIMA;   // Nome da classe, não "this"
    }
}
Validacoes.idadeValida(30);                  // Sem new
```

```ts
export const PLANO = { BASICO: "Basico", PREMIUM: "Premium" } as const;
export type Plano = (typeof PLANO)[keyof typeof PLANO];   // "Basico" | "Premium"

function planoValido(texto: string): texto is Plano {     // Guarda de tipo
    return texto === PLANO.BASICO || texto === PLANO.PREMIUM;
}
```

## Coleções (módulo 08)

```ts
const lista: Aluno[] = [];
lista.push(aluno);                       // Adiciona no fim
lista.at(-1);                            // Último: Aluno | undefined
lista.splice(posicao, 1);                // Remove 1 item
lista.find((a) => a.nome === "Ana");     // Aluno | undefined
lista.filter((a) => a.idade >= 18);      // Lista nova
lista.map((a) => a.nome);                // Lista transformada

const porChave = new Map<string, Aluno>();
porChave.set("Ana", aluno);
porChave.get("Ana");                     // Aluno | undefined

const semRepetir = new Set<string>(["a", "a"]);   // size 1

get alunos(): readonly Aluno[] {         // Entrega só para leitura
    return this._alunos;
}
```

## Entrada de dados (módulo 09)

```ts
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const texto = (await rl.question("Idade: ")).trim();
const numero = texto === "" ? NaN : Number(texto);   // Number("") seria 0
rl.close();

async function ler(): Promise<string> {              // async devolve Promise
    return await rl.question("Nome: ");
}

for (const [posicao, item] of lista.entries()) { }   // Posição e item
```

## Igualdade (módulo 10)

```ts
a === b;                                  // Mesmo objeto?
mesmoAluno(outro: Aluno): boolean {       // Mesma identidade?
    return this.matricula === outro.matricula;
}
lista.some((a) => a.mesmoAluno(novo));    // Existe alguém igual?
porMatricula.set(novo.matricula, novo);   // Map por identidade não duplica
objeto instanceof Aluno;                  // Veio da classe?
```

## Herança (módulo 11)

```ts
export class Carro extends Veiculo {
    constructor(marca: string, portas: number) {
        super(marca);                 // Antes de usar this
        this.portas = portas;
    }

    override exibirInfo(): void {
        super.exibirInfo();           // Reaproveita a mãe
    }
}
```

## Polimorfismo (módulo 12)

```ts
const veiculos: Veiculo[] = [new Carro("a"), new Moto("b")];
for (const v of veiculos) v.acelerar(10);      // Cada objeto roda a sua versão

if (v instanceof Moto) v.empinar();            // Estreitamento

default: { const faltou: never = forma; }      // Todos os casos tratados?
```

## Classes abstratas (módulo 13)

```ts
export abstract class Forma {
    abstract get nome(): string;
    abstract area(): number;
    descricao(): string { return `${this.nome}: ${this.area()}`; }
}

const total = formas.reduce((soma, f) => soma + f.area(), 0);
```

## Interfaces (módulo 14)

```ts
export interface Pagavel {
    readonly nome: string;
    pagamento(): number;
}
export class Freelancer implements Pagavel, Avaliavel {}
export interface Estudio extends Reproduzivel, Gravavel {}

if ("avaliar" in item) {}   // Interface não existe na execução
```

## Exceções (módulo 15)

```ts
export class SaldoError extends Error {
    override readonly name = "SaldoError";
}

try {
    conta.sacar(500);
} catch (erro) {                     // unknown
    if (!(erro instanceof SaldoError)) throw erro;
    console.log(erro.message);
} finally {
    console.log("fim");
}

throw new Error("traduzido", { cause: erro });
```

## Refatoração (módulo 16)

```ts
const MENSALIDADE: Record<Plano, number> = { basico: 79, premium: 129 };

constructor(nome: string, ...notas: number[]) {}   // Quantas notas vierem
```

Ciclo: rodar e guardar a saída, mudar pouco, `tsc`, rodar, comparar.

## Quando o `tsc` reclama (módulos 00 a 16)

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
| `TS2300` | Duplicate identifier X | Campo e acessor com o mesmo nome (use `_nome` no campo) |
| `TS6234` | This expression is not callable because it is a 'get' accessor | Escreveu `pessoa.nome()` em vez de `pessoa.nome` |
| `TS4112` | This member cannot have an 'override' modifier because its containing class does not extend another class | Escreveu `override toString()` numa classe sem `extends` |
| `TS18013` | Property #X is not accessible outside class | Leu ou escreveu um `#campo` fora da classe |
| `TS1095` | A 'set' accessor cannot have a return type annotation | Declarou tipo de retorno num `set` |
| `TS2408` | Setters cannot return a value | Usou `return false` (ou outro valor) dentro de um `set` |
| `TS2345` | Argument of type X is not assignable to parameter of type Y | Passou um argumento de tipo errado |
| `TS2532` | Object is possibly undefined | Usou o resultado de `find` ou `get` sem conferir |
| `TS1308` | await expressions are only allowed within async functions | Usou `await` numa função sem `async` |
| `TS2367` | This comparison appears to be unintentional because the types have no overlap | Comparou valores de tipos que nunca seriam iguais |
| `TS2377` | Constructors for derived classes must contain a 'super' call | Construtor da filha sem `super(...)` |
| `TS4113` | This member cannot have an 'override' modifier because it is not declared in the base class | `override` num nome que a mãe não tem |
| `TS4114` | This member must have an 'override' modifier because it overrides a member in the base class | Sobrescreveu sem avisar |
| `TS2445` | Property is protected and only accessible within class and its subclasses | Acessou um membro `protected` de fora |
| `TS2416` | Property in type is not assignable to the same property in base type | Sobrescrita com assinatura incompatível |
| `TS2393` | Duplicate function implementation | Dois métodos com o mesmo nome e dois corpos |
| `TS2511` | Cannot create an instance of an abstract class | `new` numa classe abstrata |
| `TS2515` | Non-abstract class does not implement inherited abstract member | Filha sem um método obrigatório |
| `TS1244` | Abstract methods can only appear within an abstract class | Método `abstract` em classe comum |
| `TS2420` | Class incorrectly implements interface | Contrato assinado e não cumprido |
| `TS2693` | 'X' only refers to a type, but is being used as a value here | `new` ou `instanceof` com interface |
| `TS18046` | 'erro' is of type 'unknown' | Usou o erro do `catch` sem conferir o tipo |

Já `TS2540` (escrever numa propriedade só de leitura) e `TS2564` (campo sem valor inicial) valem também para getters sem setter e para campos preenchidos só por setters.
