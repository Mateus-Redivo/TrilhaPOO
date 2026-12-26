import type { Climatizado } from "../types/Climatizado.ts";
import type { Reservavel } from "../types/Reservavel.ts";

export class Auditorio implements Reservavel, Climatizado {
    readonly nome = "Auditorio";
    private grupo: string | undefined;

    reservar(grupo: string): boolean {
        if (this.grupo !== undefined) {
            return false;
        }
        this.grupo = grupo;
        return true;
    }

    ajustar(graus: number): void {
        console.log(`${this.nome} ajustado para ${graus} graus`);
    }
}
