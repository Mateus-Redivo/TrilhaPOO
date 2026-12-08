import { Eletrodomestico } from "./Eletrodomestico.ts";

export class AparelhoCozinha extends Eletrodomestico {
    readonly potencia: number;

    constructor(marca: string, voltagem: 110 | 220, potencia: number) {
        super(marca, voltagem);
        this.potencia = potencia;
    }

    override exibirInfo(): void {
        super.exibirInfo();
        console.log(`Potencia: ${this.potencia}W`);
    }
}
