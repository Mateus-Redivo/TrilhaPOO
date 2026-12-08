export class ValorInvalidoError extends Error {
    override readonly name = "ValorInvalidoError";

    constructor(valor: number) {
        super(`Valor invalido para a operacao: ${valor}`);
    }
}
