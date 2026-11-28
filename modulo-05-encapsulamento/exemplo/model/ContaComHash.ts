// Protecao com "#": regra do proprio JavaScript, garantida NA EXECUCAO.
// O campo #saldo so existe dentro das chaves desta classe. Escrever
// "conta.#saldo" fora dela nao e so um erro de tipo: o Node nem executa o arquivo
// (SyntaxError, antes da primeira linha rodar).
//
// Repare que o getter pode se chamar "saldo": o nome do campo e "#saldo",
// entao nao ha conflito e nao precisamos do "_".
export class ContaComHash {
    #saldo: number;

    constructor(saldoInicial: number) {
        this.#saldo = saldoInicial;
    }

    get saldo(): number {
        return this.#saldo;
    }

    depositar(valor: number): void {
        this.#saldo += valor;
    }
}
