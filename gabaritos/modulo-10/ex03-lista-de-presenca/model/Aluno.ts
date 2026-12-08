export class Aluno {
    readonly matricula: string;
    readonly nome: string;

    constructor(matricula: string, nome: string) {
        this.matricula = matricula;
        this.nome = nome;
    }

    toString(): string {
        return `${this.nome} (matricula ${this.matricula})`;
    }
}
