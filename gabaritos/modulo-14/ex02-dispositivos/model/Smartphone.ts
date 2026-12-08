import type { Carregavel } from "../types/Carregavel.ts";
import type { Conectavel } from "../types/Conectavel.ts";

export class Smartphone implements Conectavel, Carregavel {
    readonly nome: string;
    private _rede: string | undefined;
    private _bateria = 50;

    constructor(modelo: string) {
        this.nome = `Smartphone ${modelo}`;
    }

    get rede(): string | undefined {
        return this._rede;
    }

    get bateria(): number {
        return this._bateria;
    }

    conectar(rede: string): void {
        if (rede.trim() === "") {
            console.log("Nome de rede vazio");
            return;
        }
        this._rede = rede;
        console.log(`${this.nome} conectado a rede ${rede}.`);
    }

    desconectar(): void {
        this._rede = undefined;
    }

    carregar(minutos: number): void {
        if (minutos <= 0) {
            console.log("Minutos devem ser maiores que zero");
            return;
        }
        this._bateria = Math.min(100, this._bateria + minutos);
    }
}
