// Protecao com "private": regra do TSC, conferida ANTES de executar.
// Na execucao o campo _saldo e um campo comum, como qualquer outro.
export class ContaComPrivate {
    private _saldo: number;

    constructor(saldoInicial: number) {
        this._saldo = saldoInicial;
    }

    get saldo(): number {
        return this._saldo;
    }

    depositar(valor: number): void {
        this._saldo += valor;
    }
}
