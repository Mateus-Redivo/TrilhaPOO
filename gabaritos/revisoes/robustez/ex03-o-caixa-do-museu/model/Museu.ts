import { TurnoNaoEncontradoError } from "../exception/TurnoNaoEncontradoError.ts";
import type { Turno } from "./Turno.ts";

export class Museu {
    readonly turnos: readonly Turno[];

    constructor(turnos: Turno[]) {
        this.turnos = turnos;
    }

    reservar(numero: number, n: number): void {
        const turno = this.turnos.find((item) => item.numero === numero);
        if (turno === undefined) {
            throw new TurnoNaoEncontradoError(numero);
        }
        turno.reservar(n);
    }
}
