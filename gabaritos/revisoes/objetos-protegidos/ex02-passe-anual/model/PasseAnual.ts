import { Regras } from "../util/Regras.ts";

export class PasseAnual {
    #titular = "Sem nome";
    #visitas = 0;

    constructor(titular: string) {
        this.titular = titular;
    }

    get titular(): string {
        return this.#titular;
    }

    set titular(nome: string) {
        if (!Regras.nomeValido(nome)) {
            console.log("Erro: nome invalido.");
            return;
        }
        this.#titular = nome;
    }

    get visitas(): number {
        return this.#visitas;
    }

    creditar(n: number): void {
        if (!Regras.quantidadeValida(n)) {
            console.log(`Erro: quantidade invalida: ${n}`);
            return;
        }
        this.#visitas += n;
    }

    usar(n: number): boolean {
        if (!Regras.quantidadeValida(n) || n > this.#visitas) {
            console.log(`Erro: uso recusado: ${n}`);
            return false;
        }
        this.#visitas -= n;
        return true;
    }

    toString(): string {
        return `${this.#titular}: ${this.#visitas} visita(s)`;
    }
}
