import { Funcionario } from "./Funcionario.ts";

export class Gerente extends Funcionario {
    readonly equipe: number;
    private _meta = 50000;

    constructor(nome: string, salarioBase: number, departamento: string, equipe: number) {
        super(nome, salarioBase, departamento);
        this.equipe = equipe;
    }

    override get cargo(): string {
        return "Gerente";
    }

    override salario(): number {
        return this.salarioBase * 1.5;
    }

    override bonus(): number {
        return this.salarioBase * (this.equipe >= 5 ? 0.2 : 0.1);
    }

    // Sem valor, a meta sai do tamanho da equipe
    definirMeta(valor = this.equipe * 10000, meses = 1): void {
        this._meta = valor;
        console.log(`Meta de ${this.nome}: R$ ${this._meta.toFixed(2)} em ${meses} mes(es)`);
    }
}
