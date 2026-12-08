import { Instrumento } from "./Instrumento.ts";

export class Bateria extends Instrumento {
    override tocar(): void {
        console.log(`${this.nome} esta sendo batucada.`);
    }
}
