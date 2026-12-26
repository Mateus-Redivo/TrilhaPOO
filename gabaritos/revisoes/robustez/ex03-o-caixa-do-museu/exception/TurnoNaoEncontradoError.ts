export class TurnoNaoEncontradoError extends Error {
    override readonly name = "TurnoNaoEncontradoError";

    constructor(numero: number) {
        super(`Turno ${numero} nao existe.`);
    }
}
