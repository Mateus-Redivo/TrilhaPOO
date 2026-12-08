export class Conta {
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

    depositar(valor: number): void {
        if (valor > 0) {
            this._saldo += valor;
        }
    }

    sacar(valor: number): void {
        if (valor > 0 && valor <= this._saldo) {
            this._saldo -= valor;
        }
    }

    toString(): string {
        return `Conta ${this.numero} | ${this.titular} | R$ ${this._saldo.toFixed(2)}`;
    }
}
