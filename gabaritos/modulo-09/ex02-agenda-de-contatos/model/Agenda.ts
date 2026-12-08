import type { Contato } from "./Contato.ts";

export class Agenda {
    private _contatos: Contato[] = [];

    get contatos(): readonly Contato[] {
        return this._contatos;
    }

    adicionar(contato: Contato): void {
        this._contatos.push(contato);
    }

    // Os dois lados em minúsculas: "ana" encontra "Mariana"
    buscar(trecho: string): Contato[] {
        const procurado = trecho.toLowerCase();
        return this._contatos.filter((c) => c.nome.toLowerCase().includes(procurado));
    }

    favoritos(): Contato[] {
        return this._contatos.filter((c) => c.favorito);
    }

    remover(posicao: number): void {
        this._contatos.splice(posicao, 1);
    }
}
