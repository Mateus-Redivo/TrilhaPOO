export class Produto {
    readonly id: number;
    readonly nome: string;
    readonly preco: number;
    private _quantidade = 0;

    constructor(id: number, nome: string, preco: number) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
    }

    get quantidade(): number {
        return this._quantidade;
    }

    // Positivo entra, negativo sai. Devolve false quando a mudança é recusada
    movimentar(variacao: number): boolean {
        if (!Number.isInteger(variacao) || this._quantidade + variacao < 0) {
            return false;
        }
        this._quantidade += variacao;
        return true;
    }

    toString(): string {
        return `${this.id} | ${this.nome} | R$ ${this.preco.toFixed(2)} | ${this._quantidade} un.`;
    }
}
