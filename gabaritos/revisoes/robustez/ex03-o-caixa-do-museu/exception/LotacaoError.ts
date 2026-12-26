export class LotacaoError extends Error {
    override readonly name = "LotacaoError";

    constructor(restantes: number) {
        super(`Lotacao: restam so ${restantes} vaga(s).`);
    }
}
