import type { Livro } from "./Livro.ts";

export class Livraria {
    private _livros: Livro[] = [];

    get livros(): readonly Livro[] {
        return this._livros;
    }

    possui(livro: Livro): boolean {
        return this._livros.some((existente) => existente.mesmoLivro(livro));
    }

    // Devolve false quando o cadastro é recusado
    cadastrar(livro: Livro): boolean {
        if (this.possui(livro)) {
            return false;
        }
        this._livros.push(livro);
        return true;
    }
}
