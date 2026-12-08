import { FormaTridimensional } from "./FormaTridimensional.ts";

export class Esfera extends FormaTridimensional {
    readonly raio: number;

    constructor(raio: number) {
        super();
        this.raio = raio;
    }

    override get nome(): string {
        return "Esfera";
    }

    override volume(): number {
        return (4 / 3) * Math.PI * this.raio ** 3;
    }

    override areaDaSuperficie(): number {
        return 4 * Math.PI * this.raio ** 2;
    }
}
