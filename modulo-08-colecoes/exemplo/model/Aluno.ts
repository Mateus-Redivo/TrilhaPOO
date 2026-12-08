import type { Plano } from "../types/Plano.ts";

export class Aluno {
    // "readonly": o valor é definido no construtor e não muda mais
    readonly nome: string;
    readonly idade: number;
    readonly plano: Plano;

    constructor(nome: string, idade: number, plano: Plano) {
        this.nome = nome;
        this.idade = idade;
        this.plano = plano;
    }

    toString(): string {
        return `Aluno [nome=${this.nome}, idade=${this.idade}, plano=${this.plano}]`;
    }
}
