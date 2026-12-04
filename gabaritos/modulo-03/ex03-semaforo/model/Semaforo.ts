import type { CorSemaforo } from "../types/CorSemaforo.ts";

export class Semaforo {
    private cruzamento: string;
    private corAtual: CorSemaforo;
    private totalDeCiclos: number;

    constructor(cruzamento: string) {
        this.cruzamento = cruzamento;
        this.corAtual = "vermelho";
        this.totalDeCiclos = 0;
    }

    avancar(): void {
        const corAnterior = this.corAtual;

        if (this.corAtual === "vermelho") {
            this.corAtual = "verde";
        } else if (this.corAtual === "verde") {
            this.corAtual = "amarelo";
        } else {
            // Só sobra "amarelo": o tsc sabe disso pelo tipo CorSemaforo
            this.corAtual = "vermelho";
            this.totalDeCiclos++;
        }

        console.log(`Semaforo ${this.cruzamento}: ${corAnterior} -> ${this.corAtual}`);
    }

    forcarVermelho(): void {
        this.corAtual = "vermelho";
        console.log(`Semaforo ${this.cruzamento}: parada forcada, foi direto para vermelho.`);
    }

    exibirEstado(): void {
        console.log(`${this.cruzamento} | cor: ${this.corAtual} | ciclos completos: ${this.totalDeCiclos}`);
    }
}
