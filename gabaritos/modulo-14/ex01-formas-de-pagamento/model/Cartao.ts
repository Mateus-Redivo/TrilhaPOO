import type { MeioDePagamento } from "../types/MeioDePagamento.ts";

export class Cartao implements MeioDePagamento {
    private static readonly JUROS = 0.05;

    readonly valor: number;
    readonly parcelas: number;

    constructor(valor: number, parcelas: number) {
        this.valor = valor;
        this.parcelas = parcelas;
    }

    get descricao(): string {
        return `Cartao em ${this.parcelas}x`;
    }

    valorAPagar(): number {
        return this.parcelas > 1 ? this.valor * (1 + Cartao.JUROS) : this.valor;
    }
}
