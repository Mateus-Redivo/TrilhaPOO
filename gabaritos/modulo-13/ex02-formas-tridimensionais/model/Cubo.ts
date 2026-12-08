import { FormaTridimensional } from "./FormaTridimensional.ts";

export class Cubo extends FormaTridimensional {
    readonly lado: number;

    constructor(lado: number) {
        super();
        this.lado = lado;
    }

    override get nome(): string {
        return "Cubo";
    }

    override volume(): number {
        return this.lado ** 3;
    }

    override areaDaSuperficie(): number {
        return 6 * this.lado ** 2;
    }
}
