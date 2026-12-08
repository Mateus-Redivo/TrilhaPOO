import { SaldoInsuficienteError } from "../exception/SaldoInsuficienteError.ts";
import { Conta } from "./Conta.ts";

export class ContaCorrente extends Conta {
    private static readonly TARIFA_MENSAL = 12.9;

    // Tratado aqui: uma conta sem saldo não pode interromper o fechamento das outras
    override processarFimDeMes(): void {
        try {
            this.sacar(ContaCorrente.TARIFA_MENSAL);
        } catch (erro) {
            if (!(erro instanceof SaldoInsuficienteError)) {
                throw erro;
            }
            console.log(`Conta ${this.numero}: tarifa pendente, saldo insuficiente.`);
        }
    }
}
