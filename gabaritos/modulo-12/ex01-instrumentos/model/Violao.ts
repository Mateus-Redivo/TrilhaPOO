import { Instrumento } from "./Instrumento.ts";

export class Violao extends Instrumento {
    override tocar(): void {
        console.log(`${this.nome} esta sendo dedilhado.`);
    }
}
