export class PercentualInvalidoError extends Error {
    override readonly name = "PercentualInvalidoError";

    constructor(percentual: number) {
        super(`Percentual invalido: ${percentual}. Deve estar entre 0 e 100.`);
    }
}
