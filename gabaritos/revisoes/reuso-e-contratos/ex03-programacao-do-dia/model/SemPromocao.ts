import type { Promocao } from "../types/Promocao.ts";

export class SemPromocao implements Promocao {
    precoDeTerca(preco: number): number {
        return preco;
    }
}
