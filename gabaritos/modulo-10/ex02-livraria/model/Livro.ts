export class Livro {
    readonly isbn: string;
    readonly titulo: string;
    readonly autor: string;

    constructor(isbn: string, titulo: string, autor: string) {
        this.isbn = isbn;
        this.titulo = titulo;
        this.autor = autor;
    }

    // Só o ISBN identifica: título e autor podem ter sido digitados de outro jeito
    mesmoLivro(outro: Livro): boolean {
        return this.isbn === outro.isbn;
    }

    toString(): string {
        return `${this.isbn} ${this.titulo} (${this.autor})`;
    }
}
