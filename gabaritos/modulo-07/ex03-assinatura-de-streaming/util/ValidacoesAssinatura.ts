import { PLANO } from "../types/Plano.ts";
import type { Plano } from "../types/Plano.ts";

export class ValidacoesAssinatura {
    private constructor() {}

    // "texto is Plano": quando devolve true, o tsc passa a tratar o texto como Plano
    static planoValido(texto: string): texto is Plano {
        return texto === PLANO.BASICO || texto === PLANO.PADRAO || texto === PLANO.PREMIUM;
    }

    // Recebe string porque é chamado antes de o plano ser conferido
    static precoPadraoDoPlano(plano: string): number {
        if (plano === PLANO.BASICO) {
            return 19.9;
        }
        if (plano === PLANO.PREMIUM) {
            return 44.9;
        }
        return 29.9; // Padrão, ou qualquer texto desconhecido
    }
}
