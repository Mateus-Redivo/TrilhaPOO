export class Pessoa {
    // Valores seguros de partida, escritos no próprio campo. Se algum argumento
    // do construtor for recusado, o objeto fica com estes valores em vez de ficar
    // sem nome ou com idade errada. (Sem eles, o tsc reclamaria: TS2564.)
    private _nome: string = "Sem nome";
    private _idade: number = 0;
    private _altura: number = 1.70;

    // O construtor NÃO escreve em this._nome e companhia: ele passa pelos
    // setters (this.nome = ...), que são os únicos donos da validação.
    // É isso que garante que a pessoa nunca nasce num estado inválido.
    constructor(nome: string, idade: number, altura: number) {
        this.nome = nome;
        this.idade = idade;
        this.altura = altura;
    }

    saudacao(): void {
        console.log(`Ola, ${this._nome}! Voce tem ${this._idade} anos.`);
    }

    get nome(): string {
        return this._nome;
    }

    get idade(): number {
        return this._idade;
    }

    get altura(): number {
        return this._altura;
    }

    // Setters: a "alfândega" do objeto.
    // Valor inválido é recusado com uma mensagem e o atributo NÃO muda.

    set nome(novoNome: string) {
        // trim() tira os espaços das pontas; /\d/ procura algum dígito
        if (novoNome.trim() === "" || /\d/.test(novoNome)) {
            console.log("Erro: nome invalido (vazio ou com numeros).");
            return; // Recusa o valor, o atributo não muda
        }
        this._nome = novoNome;
    }

    set idade(novaIdade: number) {
        // number aceita NaN e decimais, e NaN < 0 e NaN > 150 são AMBOS falsos.
        // Por isso a conferência começa por Number.isInteger.
        if (!Number.isInteger(novaIdade) || novaIdade < 0 || novaIdade > 150) {
            console.log(`Erro: idade invalida: ${novaIdade}`);
            return;
        }
        this._idade = novaIdade;
    }

    set altura(novaAltura: number) {
        if (!Number.isFinite(novaAltura) || novaAltura < 0.3 || novaAltura > 3.0) {
            console.log(`Erro: altura invalida: ${novaAltura}`);
            return;
        }
        this._altura = novaAltura;
    }

    toString(): string {
        return `Pessoa [nome=${this._nome}, idade=${this._idade}, altura=${this._altura}]`;
    }
}
