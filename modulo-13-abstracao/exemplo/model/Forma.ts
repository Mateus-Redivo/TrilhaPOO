export abstract class Forma {
    cor: string;

    // Ninguém chama este construtor com new: só o super(...) das filhas
    constructor(cor: string) {
        this.cor = cor;
    }

    // Obrigações: a Forma genérica não sabe responder a nenhuma delas
    abstract get nome(): string;
    abstract area(): number;
    abstract perimetro(): number;

    // Concreto: pode chamar os abstratos, porque o objeto real sempre é uma filha
    descricao(): string {
        return `${this.nome} ${this.cor} | area: ${this.area().toFixed(2)} | perimetro: ${this.perimetro().toFixed(2)}`;
    }
}
