import { Conta } from "./Conta.ts";

export class ContaSalario extends Conta {
    override processarFimDeMes(): void {
        console.log(`Conta salario ${this.numero}: nada a processar no fim do mes.`);
    }
}
