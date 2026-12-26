import { LotacaoError } from "../exception/LotacaoError.ts";

export class Turno {
    private _vagas: number;

    constructor(vagas: number) {
        this._vagas = vagas;
    }

    reservar(n: number): void {
        if (!Number.isInteger(n) || n <= 0) {
            throw new RangeError(`Quantidade invalida: ${n}`);
        }
        if (n > this._vagas) {
            throw new LotacaoError(this._vagas);
        }
        this._vagas -= n;
    }

    get vagas(): number {
        return this._vagas;
    }
}
