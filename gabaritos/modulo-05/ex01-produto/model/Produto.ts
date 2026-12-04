export class Produto {
    private _nome: string;
    private _preco: number;
    private _quantidade: number;

    constructor(nome: string, preco: number, quantidade: number) {
        this._nome = nome;
        this._preco = preco;
        this._quantidade = quantidade;
    }

    calcularValorTotal(): number {
        return this._preco * this._quantidade;
    }

    vender(qtd: number): void {
        if (qtd <= 0) {
            console.log("Quantidade de venda deve ser positiva.");
            return;
        }
        // "SE a quantidade pedida for menor ou igual ao estoque, vende; SENÃO, avisa"
        if (qtd <= this._quantidade) {
            this._quantidade -= qtd;
            console.log(`Vendidas ${qtd} unidades de ${this._nome}.`);
        } else {
            console.log(
                `Nao ha estoque suficiente de ${this._nome} (disponivel: ${this._quantidade}, pedido: ${qtd}).`,
            );
        }
    }

    toString(): string {
        return `Produto [nome=${this._nome}, preco=${this._preco}, quantidade=${this._quantidade}]`;
    }

    // Getters: todos os atributos
    get nome(): string {
        return this._nome;
    }

    get preco(): number {
        return this._preco;
    }

    get quantidade(): number {
        return this._quantidade;
    }

    // Setters: só preço e quantidade (o nome do produto não muda depois de criado)
    set preco(novoPreco: number) {
        this._preco = novoPreco;
    }

    set quantidade(novaQuantidade: number) {
        this._quantidade = novaQuantidade;
    }
}
