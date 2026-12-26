import { LIMITES } from "../util/limites.ts";
import type { Produto } from "./Produto.ts";

export class Caixa {
    private _total = 0;

    vender(produto: Produto, quantidade: number): boolean {
        if (quantidade > LIMITES.maximoPorVenda || !produto.retirar(quantidade)) {
            return false;
        }
        this._total += produto.preco * quantidade;
        return true;
    }

    get total(): number {
        return this._total;
    }
}
