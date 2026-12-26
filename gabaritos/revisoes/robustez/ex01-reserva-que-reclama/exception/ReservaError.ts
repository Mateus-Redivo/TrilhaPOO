export class ReservaError extends Error {
    override readonly name = "ReservaError";

    constructor(escola: string, causa: Error) {
        super(`Nao foi possivel reservar para ${escola}`, { cause: causa });
    }
}
