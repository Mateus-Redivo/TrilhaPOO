import type { Conta } from "./Conta.ts";
import { ContaCorrente } from "./ContaCorrente.ts";
import { ContaPoupanca } from "./ContaPoupanca.ts";

export class Banco {
    processarMensal(conta: Conta): void {
        if (conta instanceof ContaCorrente) {
            conta.descontarTarifaMensal();
        } else if (conta instanceof ContaPoupanca) {
            conta.renderJuros();
        }
    }
}
