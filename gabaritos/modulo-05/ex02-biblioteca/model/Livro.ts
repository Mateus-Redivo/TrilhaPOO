export class Livro {
    private _titulo: string;
    private _autor: string;
    private _numeroPaginas: number;
    private _disponivel: boolean;

    constructor(titulo: string, autor: string, numeroPaginas: number) {
        this._titulo = titulo;
        this._autor = autor;
        this._numeroPaginas = numeroPaginas;
        this._disponivel = true; // nasce disponivel: o chamador nao informa
    }

    emprestar(): void {
        if (this._disponivel) {
            this._disponivel = false;
            console.log(`O livro '${this._titulo}' foi emprestado com sucesso!`);
        } else {
            console.log(`O livro '${this._titulo}' nao esta disponivel para emprestimo.`);
        }
    }

    devolver(): void {
        if (!this._disponivel) {
            this._disponivel = true;
            console.log(`O livro '${this._titulo}' foi devolvido com sucesso!`);
        } else {
            console.log(`O livro '${this._titulo}' ja esta disponivel na biblioteca.`);
        }
    }

    exibirInfo(): void {
        console.log(
            `Livro: ${this._titulo} | Autor: ${this._autor} | Paginas: ${this._numeroPaginas} | Disponivel: ${this._disponivel}`,
        );
    }

    // Getters: todos os atributos
    get titulo(): string {
        return this._titulo;
    }

    get autor(): string {
        return this._autor;
    }

    get numeroPaginas(): number {
        return this._numeroPaginas;
    }

    // "disponivel" SO tem getter, de proposito: quem muda esse estado sao
    // emprestar() e devolver(), que conferem a situacao do livro antes.
    // Um "set disponivel" deixaria qualquer codigo de fora marcar um livro
    // como emprestado sem passar pelas regras.
    get disponivel(): boolean {
        return this._disponivel;
    }

    // Setters: so o que pode mudar livremente
    set titulo(novoTitulo: string) {
        this._titulo = novoTitulo;
    }

    set autor(novoAutor: string) {
        this._autor = novoAutor;
    }

    set numeroPaginas(novoNumero: number) {
        this._numeroPaginas = novoNumero;
    }
}
