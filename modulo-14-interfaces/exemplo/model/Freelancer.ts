import type { Avaliavel } from "../types/Avaliavel.ts";
import type { Pagavel } from "../types/Pagavel.ts";

// Dois contratos na mesma classe
export class Freelancer implements Pagavel, Avaliavel {
    readonly nome: string;
    private readonly _valorHora: number;
    private _horas = 0;
    private _notas: number[] = [];

    constructor(nome: string, valorHora: number) {
        this.nome = nome;
        this._valorHora = valorHora;
    }

    registrarHoras(horas: number): void {
        if (horas <= 0) {
            console.log("Horas devem ser maiores que zero");
            return;
        }
        this._horas += horas;
    }

    pagamento(): number {
        return this._valorHora * this._horas;
    }

    avaliar(nota: number): void {
        if (nota < 1 || nota > 5) {
            console.log("A nota vai de 1 a 5");
            return;
        }
        this._notas.push(nota);
    }

    media(): number {
        if (this._notas.length === 0) {
            return 0;
        }
        return this._notas.reduce((soma, nota) => soma + nota, 0) / this._notas.length;
    }
}
