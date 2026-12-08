export class Aluno {
    readonly nome: string;
    readonly notaFinal: number;

    constructor(nome: string, notaFinal: number) {
        this.nome = nome;
        this.notaFinal = notaFinal;
    }

    foiAprovado(): boolean {
        return this.notaFinal >= 6;
    }

    toString(): string {
        return `${this.nome}, nota: ${this.notaFinal.toFixed(1)}`;
    }
}
