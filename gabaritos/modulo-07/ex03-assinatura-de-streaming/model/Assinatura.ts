import { PLANO } from "../types/Plano.ts";
import type { Plano } from "../types/Plano.ts";
import { ValidacoesAssinatura } from "../util/ValidacoesAssinatura.ts";

export class Assinatura {
    static readonly DIAS_TESTE_PADRAO: number = 7;
    private static _totalCriadas: number = 0;

    private _plano: Plano = PLANO.PADRAO;
    private _precoMensal: number;
    private _diasTesteGratis: number;

    // Um construtor só: cada valor padrão está escrito uma única vez,
    // e o do preço usa o parâmetro que veio antes dele
    constructor(
        plano: string = PLANO.PADRAO,
        precoMensal: number = ValidacoesAssinatura.precoPadraoDoPlano(plano),
        diasTesteGratis: number = Assinatura.DIAS_TESTE_PADRAO,
    ) {
        if (ValidacoesAssinatura.planoValido(plano)) {
            this._plano = plano;
        } else {
            console.log(`Erro: plano "${plano}" invalido, usando ${PLANO.PADRAO}.`);
        }
        this._precoMensal = precoMensal;
        this._diasTesteGratis = diasTesteGratis;
        Assinatura._totalCriadas++;
    }

    static get totalCriadas(): number {
        return Assinatura._totalCriadas;
    }

    toString(): string {
        return `Assinatura [plano=${this._plano}, precoMensal=${this._precoMensal.toFixed(2)}, diasTesteGratis=${this._diasTesteGratis}]`;
    }
}
