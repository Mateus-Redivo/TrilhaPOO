import { Forma } from "./Forma.ts";

export class Circulo extends Forma {
    readonly raio: number;

    constructor(raio: number, cor: string) {
        super(cor);
        this.raio = raio;
    }

    override get nome(): string {
        return "Circulo";
    }

    override area(): number {
        return Math.PI * this.raio ** 2;
    }

    override perimetro(): number {
        return 2 * Math.PI * this.raio;
    }
}
