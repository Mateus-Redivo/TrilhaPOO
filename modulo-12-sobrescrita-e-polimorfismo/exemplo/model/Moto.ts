import { Veiculo } from "./Veiculo.ts";

export class Moto extends Veiculo {
    override acelerar(incremento: number): void {
        console.log("Girando o punho...");
        super.acelerar(incremento);
    }

    empinar(): void {
        console.log(`${this.modelo} empinou!`);
    }
}
