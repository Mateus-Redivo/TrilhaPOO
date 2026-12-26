import type { Reservavel } from "../types/Reservavel.ts";

export class Jardim implements Reservavel {
    readonly nome = "Jardim";

    reservar(_grupo: string): boolean {
        return true;
    }
}
