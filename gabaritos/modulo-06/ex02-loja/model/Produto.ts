export class Produto {
    // Valores seguros de partida
    private _nome: string;
    private _preco: number = 0.01;
    private _quantidadeEmEstoque: number = 0;

    constructor(nome: string, preco: number, quantidadeEmEstoque: number) {
        // O nome nao tem setter, entao a regra dele mora aqui no construtor
        this._nome = nome.trim() === "" ? "Sem nome" : nome;

        // Preco e estoque passam pelos setters
        this.preco = preco;
        this.quantidadeEmEstoque = quantidadeEmEstoque;
    }

    get nome(): string {
        return this._nome;
    }

    get preco(): number {
        return this._preco;
    }

    get quantidadeEmEstoque(): number {
        return this._quantidadeEmEstoque;
    }

    set preco(novoPreco: number) {
        // !(x > 0) tambem recusa NaN, que nao e maior que nada
        if (!Number.isFinite(novoPreco) || !(novoPreco > 0)) {
            console.log(`Erro: preco invalido (${novoPreco}). Deve ser maior que zero.`);
            return;
        }
        this._preco = novoPreco;
    }

    set quantidadeEmEstoque(novaQuantidade: number) {
        if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
            console.log(`Erro: quantidade invalida (${novaQuantidade}). Deve ser um inteiro nao negativo.`);
            return;
        }
        this._quantidadeEmEstoque = novaQuantidade;
    }

    toString(): string {
        return `Produto [nome=${this._nome}, preco=${this._preco}, quantidadeEmEstoque=${this._quantidadeEmEstoque}]`;
    }
}
