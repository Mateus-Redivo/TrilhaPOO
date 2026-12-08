import { FormaTridimensional } from "./FormaTridimensional.ts";

export class Cilindro extends FormaTridimensional {
    readonly raio: number;
    readonly altura: number;

    constructor(raio: number, altura: number) {
        super();
        this.raio = raio;
        this.altura = altura;
    }

    override get nome(): string {
        return "Cilindro";
    }

    override volume(): number {
        return Math.PI * this.raio ** 2 * this.altura;
    }

    override areaDaSuperficie(): number {
        return 2 * Math.PI * this.raio * (this.raio + this.altura);
    }
}
