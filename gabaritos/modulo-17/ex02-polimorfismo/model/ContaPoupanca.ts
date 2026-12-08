import { Conta } from "./Conta.ts";

export class ContaPoupanca extends Conta {
    private static readonly RENDIMENTO = 0.01;

    override processarFimDeMes(): void {
        this.depositar(this.saldo * ContaPoupanca.RENDIMENTO);
    }
}
