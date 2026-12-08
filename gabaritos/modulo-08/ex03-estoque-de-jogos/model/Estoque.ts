import type { Jogo } from "./Jogo.ts";

export class Estoque {
    // A chave é o título: buscar um jogo não exige percorrer a coleção
    private _jogos = new Map<string, Jogo>();

    adicionar(jogo: Jogo): void {
        this._jogos.set(jogo.titulo, jogo);
    }

    calcularValorTotal(): number {
        let total = 0;
        for (const jogo of this._jogos.values()) {
            total += jogo.preco * jogo.quantidade;
        }
        return total;
    }

    listarPorGenero(genero: string): Jogo[] {
        return [...this._jogos.values()].filter((jogo) => jogo.genero === genero);
    }

    listarGeneros(): string[] {
        return [...new Set([...this._jogos.values()].map((jogo) => jogo.genero))];
    }

    venderUnidade(titulo: string): void {
        const jogo = this._jogos.get(titulo);
        if (jogo === undefined) {
            console.log(`Jogo nao encontrado: ${titulo}`);
            return;
        }
        if (!jogo.retirarUnidade()) {
            console.log(`Sem estoque de ${titulo}`);
            return;
        }
        console.log(`Vendida 1 unidade de ${titulo}. Restam: ${jogo.quantidade}`);
    }
}
