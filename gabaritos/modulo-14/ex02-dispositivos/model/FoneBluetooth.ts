import type { Carregavel } from "../types/Carregavel.ts";

export class FoneBluetooth implements Carregavel {
    readonly nome: string;
    private _bateria = 20;

    constructor(marca: string) {
        this.nome = `Fone ${marca}`;
    }

    get bateria(): number {
        return this._bateria;
    }

    carregar(minutos: number): void {
        if (minutos <= 0) {
            console.log("Minutos devem ser maiores que zero");
            return;
        }
        this._bateria = Math.min(100, this._bateria + minutos * 2);
    }
}
