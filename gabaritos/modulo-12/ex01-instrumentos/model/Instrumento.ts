export class Instrumento {
    readonly nome: string;

    constructor(nome: string) {
        this.nome = nome;
    }

    tocar(): void {
        console.log(`${this.nome} esta tocando.`);
    }

    // Sobrecarga: duas formas de chamar, uma implementação
    afinar(): void;
    afinar(nivel: number): void;
    afinar(nivel?: number): void {
        if (nivel === undefined) {
            console.log(`${this.nome} afinado no padrao.`);
            return;
        }
        console.log(`${this.nome} afinado no nivel ${nivel}.`);
    }
}
