import type { Promocao } from "../types/Promocao.ts";

export class AbatimentoFixo implements Promocao {
    private valor: number;

    constructor(valor: number) {
        this.valor = valor;
    }

    precoDeTerca(preco: number): number {
        return preco - this.valor;
    }
}
