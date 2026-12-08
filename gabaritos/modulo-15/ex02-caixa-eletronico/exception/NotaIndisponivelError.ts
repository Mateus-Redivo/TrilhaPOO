export class NotaIndisponivelError extends Error {
    override readonly name = "NotaIndisponivelError";

    constructor(nota: number) {
        super(`O caixa so possui notas de R$ ${nota}.`);
    }
}
