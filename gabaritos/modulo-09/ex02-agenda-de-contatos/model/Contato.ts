export class Contato {
    readonly nome: string;
    readonly telefone: string;
    readonly email: string;
    private _favorito: boolean = false;

    constructor(nome: string, telefone: string, email: string) {
        this.nome = nome;
        this.telefone = telefone;
        this.email = email;
    }

    static emailValido(email: string): boolean {
        return email.includes("@");
    }

    get favorito(): boolean {
        return this._favorito;
    }

    alternarFavorito(): void {
        this._favorito = !this._favorito;
    }

    toString(): string {
        const marca = this._favorito ? " *FAVORITO*" : "";
        return `Contato [nome=${this.nome}, telefone=${this.telefone}, email=${this.email}]${marca}`;
    }
}
