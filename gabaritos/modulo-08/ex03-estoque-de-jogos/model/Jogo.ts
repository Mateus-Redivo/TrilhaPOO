export class Jogo {
    readonly titulo: string;
    readonly genero: string;
    readonly preco: number;
    private _quantidade: number;

    constructor(titulo: string, genero: string, preco: number, quantidade: number) {
        this.titulo = titulo;
        this.genero = genero;
        this.preco = preco;
        this._quantidade = quantidade;
    }

    get quantidade(): number {
        return this._quantidade;
    }

    // Devolve false quando não há o que retirar
    retirarUnidade(): boolean {
        if (this._quantidade === 0) {
            return false;
        }
        this._quantidade--;
        return true;
    }

    toString(): string {
        return `${this.titulo} | ${this.genero} | R$ ${this.preco.toFixed(2)} | qtd: ${this._quantidade}`;
    }
}
