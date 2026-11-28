export class Usuario {
    private _nome: string;
    private _email: string;
    private _idade: number;

    constructor(nome: string, email: string, idade: number) {
        this._nome = nome;
        this._email = email;
        this._idade = idade;
    }

    exibirDados(): void {
        console.log(`Nome: ${this._nome} | Email: ${this._email} | Idade: ${this._idade}`);
    }

    // Getters
    get nome(): string {
        return this._nome;
    }

    get email(): string {
        return this._email;
    }

    get idade(): number {
        return this._idade;
    }

    // Setters
    set nome(novoNome: string) {
        this._nome = novoNome;
    }

    set email(novoEmail: string) {
        this._email = novoEmail;
    }

    set idade(novaIdade: number) {
        this._idade = novaIdade;
    }
}
