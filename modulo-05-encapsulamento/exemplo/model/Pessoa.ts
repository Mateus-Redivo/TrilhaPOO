// A Pessoa do módulo 04, agora com acesso controlado.
//
// Convenção da trilha a partir daqui:
//   - o atributo guardado é private e começa com "_" (_nome, _idade, _altura);
//   - quem está fora da classe usa o getter/setter, que tem o nome SEM o "_"
//     (pessoa.nome, pessoa.idade, pessoa.altura).
// Assim "pessoa.nome" parece um atributo, mas por trás roda um método.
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

    // Getters: leitura controlada. "get nome()" é chamado em "pessoa.nome".
    get nome(): string {
        return this._nome;
    }

    get idade(): number {
        return this._idade;
    }

    get altura(): number {
        return this._altura;
    }

    // Setters: escrita controlada. "set nome(x)" é chamado em "pessoa.nome = x".
    // (ainda SEM validação: isso é o assunto do próximo módulo)
    set nome(novoNome: string) {
        this._nome = novoNome;
    }

    set idade(novaIdade: number) {
        this._idade = novaIdade;
    }

    set altura(novaAltura: number) {
        this._altura = novaAltura;
    }

    // toString() é um método comum: você decide o texto que representa o objeto.
    // Não existe "@Override" aqui, e a palavra "override" nem pode ser usada,
    // porque esta classe não herda de nenhuma outra (herança: módulo 11).
    toString(): string {
        return `Pessoa [nome=${this._nome}, idade=${this._idade}, altura=${this._altura}]`;
    }
}
