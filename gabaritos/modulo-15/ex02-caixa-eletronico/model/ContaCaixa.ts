import { NotaIndisponivelError } from "../exception/NotaIndisponivelError.ts";
import { SaldoInsuficienteError } from "../exception/SaldoInsuficienteError.ts";
import { ValorInvalidoError } from "../exception/ValorInvalidoError.ts";

export class ContaCaixa {
    private static readonly NOTA = 10;

    private _saldo: number;

    constructor(saldoInicial: number) {
        this._saldo = saldoInicial;
    }

    get saldo(): number {
        return this._saldo;
    }

    depositar(valor: number): void {
        this.exigirPositivo(valor);
        this._saldo += valor;
    }

    // A ordem das conferências importa: primeiro o valor faz sentido?
    sacar(valor: number): void {
        this.exigirPositivo(valor);
        if (valor % ContaCaixa.NOTA !== 0) {
            throw new NotaIndisponivelError(ContaCaixa.NOTA);
        }
        if (valor > this._saldo) {
            throw new SaldoInsuficienteError(this._saldo, valor);
        }
        this._saldo -= valor;
    }

    private exigirPositivo(valor: number): void {
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new ValorInvalidoError(valor);
        }
    }
}
