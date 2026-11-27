// Em TypeScript a classe tem UM unico constructor (nao existem dois corpos
// com o mesmo nome, como no Java). Para oferecer "mais de um jeito de criar",
// usamos duas ferramentas, ambas visiveis nesta classe:
//   1. parametro com VALOR PADRAO (altura)
//   2. metodo estatico de FABRICA (anonima)
export class Pessoa {
    private nome: string;
    private idade: number;
    private altura: number;

    // O terceiro parametro tem valor padrao: quem chama pode omiti-lo.
    // new Pessoa("Davi", 20)        -> altura vale 1.70
    // new Pessoa("Ana", 30, 1.65)   -> altura vale 1.65
    constructor(nome: string, idade: number, altura: number = 1.70) {
        this.nome = nome;
        this.idade = idade;
        this.altura = altura;
    }

    // Metodo estatico: pertence a CLASSE, nao a um objeto. Chama-se assim:
    // Pessoa.anonima(), sem precisar de nenhuma pessoa antes. Esta "fabrica"
    // tem nome proprio e devolve uma Pessoa com valores padrao para tudo.
    static anonima(): Pessoa {
        return new Pessoa("Carlos", 20, 1.75);
    }

    saudacao(): void {
        console.log(`Ola, ${this.nome}! Voce tem ${this.idade} anos.`);
    }

    exibirDados(): void {
        console.log(`Nome: ${this.nome} | Idade: ${this.idade} | Altura: ${this.altura.toFixed(2)}m`);
    }
}
