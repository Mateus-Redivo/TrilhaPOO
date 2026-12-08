export class TicketInvalidoError extends Error {
    override readonly name = "TicketInvalidoError";

    constructor(ticket: string) {
        super(`Ticket invalido: ${ticket}`);
    }
}
