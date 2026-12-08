import type { Conectavel } from "../types/Conectavel.ts";

// Fica na tomada: não faz sentido ser Carregavel
export class SmartTv implements Conectavel {
    readonly nome: string;
    private _rede: string | undefined;

    constructor(polegadas: number) {
        this.nome = `SmartTv ${polegadas}pol`;
    }

    get rede(): string | undefined {
        return this._rede;
    }

    conectar(rede: string): void {
        if (rede.trim() === "") {
            console.log("Nome de rede vazio");
            return;
        }
        this._rede = rede;
        console.log(`${this.nome} conectada a rede ${rede}.`);
    }

    desconectar(): void {
        this._rede = undefined;
    }
}
