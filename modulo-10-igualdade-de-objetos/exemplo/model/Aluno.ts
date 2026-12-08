export class Aluno {
    readonly matricula: string;
    private _nome: string;

    constructor(matricula: string, nome: string) {
        this.matricula = matricula;
        this._nome = nome;
    }

    get nome(): string {
        return this._nome;
    }

    set nome(novoNome: string) {
        this._nome = novoNome;
    }

    // "Igual" é uma decisão do problema: aqui, quem identifica é a matrícula
    mesmoAluno(outro: Aluno): boolean {
        return this.matricula === outro.matricula;
    }

    toString(): string {
        return `${this._nome} (matricula ${this.matricula})`;
    }
}
