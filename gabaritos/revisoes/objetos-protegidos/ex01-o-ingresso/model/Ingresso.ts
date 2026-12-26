export class Ingresso {
    private static readonly PRECO_PADRAO = 20;
    private static readonly SEM_PORTADOR = "ao portador";

    private _exposicao: string;
    private _preco: number;
    private _portador: string;

    constructor(exposicao: string, preco: number = Ingresso.PRECO_PADRAO, portador: string = Ingresso.SEM_PORTADOR) {
        this._exposicao = exposicao;
        this._preco = preco;
        this._portador = portador;
    }

    static cortesia(exposicao: string, portador: string): Ingresso {
        return new Ingresso(exposicao, 0, portador);
    }

    get exposicao(): string {
        return this._exposicao;
    }

    get preco(): number {
        return this._preco;
    }

    get portador(): string {
        return this._portador;
    }

    toString(): string {
        return `${this._exposicao} | ${this._portador} | R$ ${this._preco.toFixed(2)}`;
    }
}
