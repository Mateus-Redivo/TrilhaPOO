export abstract class Entrada {
    readonly visitante: string;
    protected precoBase: number;

    constructor(visitante: string, precoBase: number) {
        this.visitante = visitante;
        this.precoBase = precoBase;
    }

    abstract preco(): number;

    descricao(): string {
        return "Entrada";
    }

    toString(): string {
        return `${this.descricao()} - ${this.visitante} - R$ ${this.preco().toFixed(2)}`;
    }
}
