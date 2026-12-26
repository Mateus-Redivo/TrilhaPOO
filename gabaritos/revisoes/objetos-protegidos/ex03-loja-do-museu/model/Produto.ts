import { LIMITES } from "../util/limites.ts";

export class Produto {
    private _nome: string;
    private _preco: number = LIMITES.precoMinimo;
    private _estoque = 0;

    constructor(nome: string, preco: number, estoque: number = 0) {
        this._nome = nome;
        if (Number.isFinite(preco) && preco >= LIMITES.precoMinimo) {
            this._preco = preco;
        } else {
            console.log(`Erro: preco invalido para ${nome}.`);
        }
        this.repor(estoque);
    }

    repor(n: number): boolean {
        if (!Number.isInteger(n) || n <= 0) {
            return false;
        }
        this._estoque += n;
        return true;
    }

    retirar(n: number): boolean {
        if (!Number.isInteger(n) || n <= 0 || n > this._estoque) {
            return false;
        }
        this._estoque -= n;
        return true;
    }

    get nome(): string {
        return this._nome;
    }

    get preco(): number {
        return this._preco;
    }

    get estoque(): number {
        return this._estoque;
    }
}
