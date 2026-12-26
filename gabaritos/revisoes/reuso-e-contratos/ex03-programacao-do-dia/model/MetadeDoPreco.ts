import type { Promocao } from "../types/Promocao.ts";

export class MetadeDoPreco implements Promocao {
    precoDeTerca(preco: number): number {
        return preco / 2;
    }
}
