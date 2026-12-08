import { AparelhoCozinha } from "./AparelhoCozinha.ts";

export class Microondas extends AparelhoCozinha {
    readonly tempoMaximo: number;

    constructor(marca: string, voltagem: 110 | 220, potencia: number, tempoMaximo: number) {
        super(marca, voltagem, potencia);
        this.tempoMaximo = tempoMaximo;
    }

    aquecer(minutos: number): void {
        if (minutos > this.tempoMaximo) {
            console.log(`Erro: o maximo permitido e ${this.tempoMaximo} minutos.`);
            return;
        }
        console.log(`Aquecendo por ${minutos} minutos.`);
    }

    override exibirInfo(): void {
        super.exibirInfo();
        console.log(`Tempo maximo: ${this.tempoMaximo} minutos`);
    }
}
