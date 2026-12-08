import type { Interface } from "node:readline/promises";

export class Teclado {
    private _rl: Interface;

    constructor(rl: Interface) {
        this._rl = rl;
    }

    async lerTexto(pergunta: string): Promise<string> {
        while (true) {
            const texto = (await this._rl.question(pergunta)).trim();
            if (texto !== "") {
                return texto;
            }
            console.log("Erro: o campo nao pode ficar vazio.");
        }
    }

    // Só garante que é um número: a regra sobre o valor é do modelo
    async lerNumero(pergunta: string): Promise<number> {
        while (true) {
            const numero = Number(await this.lerTexto(pergunta));
            if (Number.isFinite(numero)) {
                return numero;
            }
            console.log("Erro: digite um numero.");
        }
    }

    async lerInteiro(pergunta: string, minimo: number, maximo: number): Promise<number> {
        while (true) {
            const numero = await this.lerNumero(pergunta);
            if (Number.isInteger(numero) && numero >= minimo && numero <= maximo) {
                return numero;
            }
            console.log(`Erro: digite um numero inteiro de ${minimo} a ${maximo}.`);
        }
    }
}
