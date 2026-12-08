import { SaldoInsuficienteError } from "../exception/SaldoInsuficienteError.ts";
import { ValorInvalidoError } from "../exception/ValorInvalidoError.ts";

export class ContaSimples {
    readonly titular: string;
    private _saldo = 0;

    constructor(titular: string, saldoInicial: number) {
        this.titular = titular;
        this.depositar(saldoInicial);
    }

    get saldo(): number {
        return this._saldo;
    }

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

    private exigirPositivo(valor: number): void {
        // isFinite recusa NaN, que passaria por "valor <= 0"
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new ValorInvalidoError(valor);
        }
    }
}
