import type { Pagavel } from "../types/Pagavel.ts";

export class FuncionarioClt implements Pagavel {
    readonly nome: string;
    private readonly _salario: number;

    constructor(nome: string, salario: number) {
        this.nome = nome;
        this._salario = salario;
    }

    pagamento(): number {
        return this._salario;
    }
}
