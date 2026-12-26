import type { Climatizado } from "../types/Climatizado.ts";

export class ReservaTecnica implements Climatizado {
    ajustar(graus: number): void {
        console.log(`Reserva tecnica ajustada para ${graus} graus`);
    }
}
