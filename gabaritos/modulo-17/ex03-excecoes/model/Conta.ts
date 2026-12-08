import { SaldoInsuficienteError } from "../exception/SaldoInsuficienteError.ts";
import { ValorInvalidoError } from "../exception/ValorInvalidoError.ts";

export abstract class Conta {
    readonly numero: number;
    readonly titular: string;
    private _saldo = 0;

    constructor(numero: number, titular: string) {
        this.numero = numero;
        this.titular = titular;
    }

    get saldo(): number {
        return this._saldo;
    }

    abstract processarFimDeMes(): void;

    depositar(valor: number): void {
        this.exigirPositivo(valor);
        this._saldo += valor;
    }

    sacar(valor: number): void {
        this.exigirPositivo(valor);
        if (valor > this._saldo) {
            throw new SaldoInsuficienteError(this._saldo, valor);
        }
        this._saldo -= valor;
    }

    toString(): string {
        return `Conta ${this.numero} | ${this.titular} | R$ ${this._saldo.toFixed(2)}`;
    }

    private exigirPositivo(valor: number): void {
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new ValorInvalidoError(valor);
        }
    }
}
