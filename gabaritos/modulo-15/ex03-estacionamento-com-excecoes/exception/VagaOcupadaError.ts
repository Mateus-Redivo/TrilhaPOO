export class VagaOcupadaError extends Error {
    override readonly name = "VagaOcupadaError";
    readonly vaga: number;

    constructor(vaga: number) {
        super(`Vaga ${vaga} ja esta ocupada.`);
        this.vaga = vaga;
    }
}
