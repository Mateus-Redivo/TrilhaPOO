import type { Produto } from "./Produto.ts";

export class Estoque {
    // O id é a identidade do produto, por isso é a chave
    private _produtos = new Map<number, Produto>();

    get produtos(): Produto[] {
        return [...this._produtos.values()];
    }

    cadastrar(produto: Produto): boolean {
        if (this._produtos.has(produto.id)) {
            return false;
        }
        this._produtos.set(produto.id, produto);
        return true;
    }

    buscarPorId(id: number): Produto | undefined {
        return this._produtos.get(id);
    }

    buscarPorNome(termo: string): Produto[] {
        const procurado = termo.toLowerCase();
        return this.produtos.filter((produto) => produto.nome.toLowerCase().includes(procurado));
    }

    remover(id: number): boolean {
        return this._produtos.delete(id);
    }
}
