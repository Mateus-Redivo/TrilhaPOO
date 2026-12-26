import { LotacaoError } from "../exception/LotacaoError.ts";

export class Turno {
    readonly numero: number;
    readonly nome: string;
    private vagas: number;

    constructor(numero: number, nome: string, vagas: number) {
        this.numero = numero;
        this.nome = nome;
        this.vagas = vagas;
    }

    reservar(n: number): void {
        if (n > this.vagas) {
            throw new LotacaoError(this.vagas);
        }
        this.vagas -= n;
    }

    toString(): string {
        return `${this.numero}) ${this.nome} (${this.vagas} vagas)`;
    }
}
