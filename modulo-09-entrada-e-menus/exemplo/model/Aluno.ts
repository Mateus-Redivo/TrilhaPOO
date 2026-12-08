import type { Plano } from "../types/Plano.ts";

export class Aluno {
    readonly nome: string;
    readonly idade: number;
    readonly plano: Plano;

    constructor(nome: string, idade: number, plano: Plano) {
        this.nome = nome;
        this.idade = idade;
        this.plano = plano;
    }

    toString(): string {
        return `${this.nome}, ${this.idade} anos, plano ${this.plano}`;
    }
}
