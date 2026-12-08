import { TicketInvalidoError } from "../exception/TicketInvalidoError.ts";
import { VagaOcupadaError } from "../exception/VagaOcupadaError.ts";

export class Estacionamento {
    private _ocupadas = new Set<number>();

    entrar(vaga: number): void {
        if (this._ocupadas.has(vaga)) {
            throw new VagaOcupadaError(vaga);
        }
        this._ocupadas.add(vaga);
        console.log(`Entrada confirmada na vaga ${vaga}.`);
    }

    sair(ticket: string): void {
        // ^TK-(\d+)$: começa com TK-, termina em um ou mais dígitos
        const numero = ticket.match(/^TK-(\d+)$/)?.[1];
        if (numero === undefined) {
            throw new TicketInvalidoError(ticket);
        }
        const vaga = Number(numero);
        // delete devolve false quando não havia nada para remover
        if (!this._ocupadas.delete(vaga)) {
            throw new TicketInvalidoError(ticket);
        }
        console.log(`Saida confirmada da vaga ${vaga}.`);
    }
}
