// A Pessoa do modulo 04, agora com acesso controlado.
//
// Convencao da trilha a partir daqui:
//   - o atributo guardado e private e comeca com "_" (_nome, _idade, _altura);
//   - quem esta fora da classe usa o getter/setter, que tem o nome SEM o "_"
//     (pessoa.nome, pessoa.idade, pessoa.altura).
// Assim "pessoa.nome" parece um atributo, mas por tras roda um metodo.
export class Pessoa {
    private _nome: string;
    private _idade: number;
    private _altura: number;

    constructor(nome: string, idade: number, altura: number = 1.70) {
        this._nome = nome;
        this._idade = idade;
        this._altura = altura;
    }

    saudacao(): void {
        console.log(`Ola, ${this._nome}! Voce tem ${this._idade} anos.`);
    }

    // Getters: leitura controlada. "get nome()" e chamado em "pessoa.nome".
    get nome(): string {
        return this._nome;
    }

    get idade(): number {
        return this._idade;
    }

    get altura(): number {
        return this._altura;
    }

    // Setters: escrita controlada. "set nome(x)" e chamado em "pessoa.nome = x".
    // (ainda SEM validacao: isso e o assunto do proximo modulo)
    set nome(novoNome: string) {
        this._nome = novoNome;
    }

    set idade(novaIdade: number) {
        this._idade = novaIdade;
    }

    set altura(novaAltura: number) {
        this._altura = novaAltura;
    }

    // toString() e um metodo comum: voce decide o texto que representa o objeto.
    // Nao existe "@Override" aqui, e a palavra "override" nem pode ser usada,
    // porque esta classe nao herda de nenhuma outra (heranca: modulo 11).
    toString(): string {
        return `Pessoa [nome=${this._nome}, idade=${this._idade}, altura=${this._altura}]`;
    }
}
