export class ItemVenda {
    private static readonly DESCONTO_GENERICO = 0.2;
    private static readonly DESCONTO_COMPRA_GRANDE = 0.1;
    private static readonly LIMITE_COMPRA_GRANDE = 100;

    readonly nome: string;
    readonly preco: number;
    readonly quantidade: number;
    readonly generico: boolean;

    constructor(nome: string, preco: number, quantidade: number, generico: boolean) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
        this.generico = generico;
    }

    subtotal(): number {
        return this.preco * this.quantidade;
    }

    // A regra de desconto, escrita uma vez
    desconto(): number {
        if (this.generico) {
            return this.subtotal() * ItemVenda.DESCONTO_GENERICO;
        }
        if (this.subtotal() > ItemVenda.LIMITE_COMPRA_GRANDE) {
            return this.subtotal() * ItemVenda.DESCONTO_COMPRA_GRANDE;
        }
        return 0;
    }

    total(): number {
        return this.subtotal() - this.desconto();
    }

    toString(): string {
        return `${this.nome} x${this.quantidade}: R$ ${this.total().toFixed(2)} (desconto R$ ${this.desconto().toFixed(2)})`;
    }
}
