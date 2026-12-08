import type { Interface } from "node:readline/promises";

// Junta num objeto só tudo o que é "perguntar e conferir".
// A interface de leitura vem de fora, pelo construtor.
export class Teclado {
    private _rl: Interface;

    constructor(rl: Interface) {
        this._rl = rl;
    }

    // "async": o método devolve uma Promise, o valor chega depois
    async lerTexto(pergunta: string): Promise<string> {
        while (true) {
            const texto = (await this._rl.question(pergunta)).trim();
            if (texto !== "") {
                return texto;
            }
            console.log("Erro: o campo nao pode ficar vazio.");
        }
    }

    async lerInteiro(pergunta: string, minimo: number, maximo: number): Promise<number> {
        while (true) {
            const texto = (await this._rl.question(pergunta)).trim();
            // Number("") vale 0, por isso o texto vazio é tratado à parte
            const numero = texto === "" ? NaN : Number(texto);
            if (Number.isInteger(numero) && numero >= minimo && numero <= maximo) {
                return numero;
            }
            console.log(`Erro: digite um numero inteiro de ${minimo} a ${maximo}.`);
        }
    }
}
