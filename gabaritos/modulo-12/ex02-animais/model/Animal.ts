export class Animal {
    readonly nome: string;
    readonly idade: number;

    constructor(nome: string, idade: number) {
        this.nome = nome;
        this.idade = idade;
    }

    // O que cada filha troca
    som(): string {
        return "um som generico";
    }

    // Escrito uma vez: this.som() encontra a versão do objeto real
    emitirSom(vezes = 1): void {
        for (let i = 0; i < vezes; i++) {
            console.log(`${this.nome} diz: ${this.som()}`);
        }
    }

    exibirInfo(): void {
        console.log(`Nome: ${this.nome}, Idade: ${this.idade}`);
    }
}
