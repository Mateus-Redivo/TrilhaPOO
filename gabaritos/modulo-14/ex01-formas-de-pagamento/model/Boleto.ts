import type { MeioDePagamento } from "../types/MeioDePagamento.ts";

export class Boleto implements MeioDePagamento {
    private static readonly MULTA = 0.02;

    readonly valor: number;
    readonly diasParaVencer: number;

    constructor(valor: number, diasParaVencer: number) {
        this.valor = valor;
        this.diasParaVencer = diasParaVencer;
    }

    // O contrato pede uma propriedade; um get a cumpre
    get descricao(): string {
        return `Boleto (vence em ${this.diasParaVencer} dias)`;
    }

    valorAPagar(): number {
        return this.diasParaVencer < 0 ? this.valor * (1 + Boleto.MULTA) : this.valor;
    }
}
