import { Cambio } from "../util/Cambio.ts";

export class ProdutoImportado {
    private _nome: string;
    private _precoEmDolares: number;

    constructor(nome: string, precoEmDolares: number) {
        this._nome = nome;
        this._precoEmDolares = precoEmDolares;
    }

    exibirPrecoConvertido(): void {
        const emReais = Cambio.paraReais(this._precoEmDolares);
        console.log(`${this._nome}: US$ ${this._precoEmDolares.toFixed(2)} (R$ ${emReais.toFixed(2)})`);
    }
}
