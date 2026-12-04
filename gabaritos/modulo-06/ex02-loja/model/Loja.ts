import { Produto } from "./Produto.ts";

export class Loja {
    private _nome: string;
    private _produto1: Produto;
    private _produto2: Produto;

    constructor(nome: string, produto1: Produto, produto2: Produto) {
        this._nome = nome;
        this._produto1 = produto1;
        this._produto2 = produto2;
    }

    // A regra "não pode vender mais do que tem" mora AQUI, na Loja: é uma regra
    // sobre a VENDA, não sobre o produto isolado.
    venderUnidades(produto: Produto, quantidade: number): void {
        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            console.log(`Venda recusada: quantidade invalida (${quantidade}).`);
            return;
        }
        if (quantidade > produto.quantidadeEmEstoque) {
            console.log(
                `Venda recusada: estoque insuficiente de ${produto.nome} (disponivel: ${produto.quantidadeEmEstoque}, pedido: ${quantidade}).`,
            );
            return;
        }
        // Lê o estoque pelo getter e atualiza pelo setter
        produto.quantidadeEmEstoque = produto.quantidadeEmEstoque - quantidade;
        const total = produto.preco * quantidade;
        console.log(`Vendidas ${quantidade} unidades de ${produto.nome}. Total: R$ ${total.toFixed(2)}`);
    }

    exibirEstoque(): void {
        console.log(`--- Estoque de ${this._nome} ---`);
        console.log(`${this._produto1}`);
        console.log(`${this._produto2}`);
    }
}
