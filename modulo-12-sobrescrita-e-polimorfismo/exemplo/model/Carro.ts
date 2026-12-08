import { Veiculo } from "./Veiculo.ts";

export class Carro extends Veiculo {
    override acelerar(incremento: number): void {
        console.log("Engatando a marcha...");
        super.acelerar(incremento);
    }
}
