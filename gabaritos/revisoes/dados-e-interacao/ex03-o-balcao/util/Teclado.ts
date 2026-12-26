import type { Interface } from "node:readline/promises";

export class Teclado {
    private rl: Interface;

    constructor(rl: Interface) {
        this.rl = rl;
    }

    async lerTexto(pergunta: string): Promise<string> {
        while (true) {
            const texto = (await this.rl.question(pergunta)).trim();
            if (texto !== "") {
                return texto;
            }
        }
    }

    async lerInteiro(pergunta: string, minimo: number, maximo: number): Promise<number> {
        while (true) {
            const texto = (await this.rl.question(pergunta)).trim();
            const numero = texto === "" ? NaN : Number(texto);
            if (Number.isInteger(numero) && numero >= minimo && numero <= maximo) {
                return numero;
            }
            console.log(`Digite um numero de ${minimo} a ${maximo}.`);
        }
    }
}
