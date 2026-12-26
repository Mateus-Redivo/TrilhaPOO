export class LotacaoError extends Error {
    override readonly name = "LotacaoError";
    readonly restantes: number;

    constructor(restantes: number) {
        super(`restam ${restantes} vaga(s)`);
        this.restantes = restantes;
    }
}
