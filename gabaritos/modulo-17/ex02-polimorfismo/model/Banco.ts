import type { Conta } from "./Conta.ts";

export class Banco {
    // Aceita qualquer filha de Conta, atual ou futura
    processarTodas(contas: readonly Conta[]): void {
        for (const conta of contas) {
            conta.processarFimDeMes();
        }
    }
}
