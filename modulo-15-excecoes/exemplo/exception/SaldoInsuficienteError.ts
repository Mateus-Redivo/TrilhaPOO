// Erro do nosso domínio: nome claro e os dados que ajudam quem for tratar
export class SaldoInsuficienteError extends Error {
    override readonly name = "SaldoInsuficienteError";
    readonly saldo: number;
    readonly valor: number;

    constructor(saldo: number, valor: number) {
        // A mensagem é guardada pela classe Error
        super(`Saldo insuficiente: saldo R$ ${saldo.toFixed(2)}, saque de R$ ${valor.toFixed(2)}`);
        this.saldo = saldo;
        this.valor = valor;
    }

    get faltante(): number {
        return this.valor - this.saldo;
    }
}
