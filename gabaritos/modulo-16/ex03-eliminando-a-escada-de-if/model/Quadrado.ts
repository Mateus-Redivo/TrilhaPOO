import { Forma } from "./Forma.ts";

export class Quadrado extends Forma {
    readonly lado: number;

    constructor(lado: number) {
        super();
        this.lado = lado;
    }

    override get tipo(): string {
        return "quadrado";
    }

    override area(): number {
        return this.lado ** 2;
    }

    override perimetro(): number {
        return 4 * this.lado;
    }
}
