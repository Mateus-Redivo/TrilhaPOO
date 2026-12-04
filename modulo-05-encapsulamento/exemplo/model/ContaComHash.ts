// Proteção com "#": regra do próprio JavaScript, garantida NA EXECUÇÃO.
// O campo #saldo só existe dentro das chaves desta classe. Escrever
// "conta.#saldo" fora dela não é só um erro de tipo: o Node nem executa o arquivo
// (SyntaxError, antes da primeira linha rodar).
//
// Repare que o getter pode se chamar "saldo": o nome do campo é "#saldo",
// então não há conflito e não precisamos do "_".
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
