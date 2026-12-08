import { Conta } from "./Conta.ts";

export class ContaPoupanca extends Conta {
    private static readonly RENDIMENTO = 0.01;

    override processarFimDeMes(): void {
        // Sem saldo não há juros, e depositar zero passou a ser um erro
        if (this.saldo > 0) {
            this.depositar(this.saldo * ContaPoupanca.RENDIMENTO);
        }
    }
}
