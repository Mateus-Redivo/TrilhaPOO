import { MeioDeTransporte } from "./MeioDeTransporte.ts";

export class Carro extends MeioDeTransporte {
    override tempoDeViagem(distancia: number): number {
        return distancia / this.velocidadeMedia;
    }
}
