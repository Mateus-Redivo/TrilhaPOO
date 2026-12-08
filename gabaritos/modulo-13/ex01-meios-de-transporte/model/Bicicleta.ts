import { MeioDeTransporte } from "./MeioDeTransporte.ts";

export class Bicicleta extends MeioDeTransporte {
    // 15% a mais por causa das paradas de descanso
    private static readonly FATOR_DESCANSO = 1.15;

    override tempoDeViagem(distancia: number): number {
        return (distancia / this.velocidadeMedia) * Bicicleta.FATOR_DESCANSO;
    }
}
