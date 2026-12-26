import type { Turno } from "../types/Turno.ts";

export class Agendamento {
    readonly escola: string;
    readonly dia: string;
    readonly turno: Turno;

    constructor(escola: string, dia: string, turno: Turno) {
        this.escola = escola;
        this.dia = dia;
        this.turno = turno;
    }

    mesmaVaga(outro: Agendamento): boolean {
        return this.dia === outro.dia && this.turno === outro.turno;
    }

    toString(): string {
        return `${this.dia} ${this.turno} - ${this.escola}`;
    }
}
