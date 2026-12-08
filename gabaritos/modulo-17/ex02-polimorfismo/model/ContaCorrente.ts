import { Conta } from "./Conta.ts";

export class ContaCorrente extends Conta {
    private static readonly TARIFA_MENSAL = 12.9;

    override processarFimDeMes(): void {
        this.sacar(ContaCorrente.TARIFA_MENSAL);
    }
}
