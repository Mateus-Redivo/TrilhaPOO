import { PercentualInvalidoError } from "../exception/PercentualInvalidoError.ts";

export class CalculadoraDeDesconto {
    static aplicar(valor: number, percentual: number): number {
        if (!Number.isFinite(percentual) || percentual < 0 || percentual > 100) {
            throw new PercentualInvalidoError(percentual);
        }
        return valor - (valor * percentual) / 100;
    }
}
