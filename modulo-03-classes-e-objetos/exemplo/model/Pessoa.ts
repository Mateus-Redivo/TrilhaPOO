// Primeira classe da trilha. Uma classe é uma planta: ela descreve os DADOS
// (atributos) e os COMPORTAMENTOS (métodos) de todos os objetos que serão
// criados a partir dela com `new`.
export class Pessoa {
    // 1. Declare os atributos, com o tipo de cada um (tipo primeiro).
    private nome: string;
    private idade: number;
    private altura: number;

    // 2. Um único construtor por enquanto: recebe os três dados de uma vez.
    constructor(nome: string, idade: number, altura: number) {
        this.nome = nome;
        this.idade = idade;
        this.altura = altura;
    }

    // Exibe uma mensagem de saudação com o nome e a idade da pessoa.
    saudacao(): void {
        console.log(`Ola, ${this.nome}! Voce tem ${this.idade} anos.`);
    }

    // Mostra todos os dados da pessoa numa linha só.
    exibirDados(): void {
        console.log(`Nome: ${this.nome} | Idade: ${this.idade} | Altura: ${this.altura}m`);
    }

    // Exemplo de método que MUDA o estado do objeto: um ano se passou.
    fazerAniversario(): void {
        this.idade = this.idade + 1;
        console.log(`${this.nome} fez aniversario! Nova idade: ${this.idade}`);
    }
}
