import { Forma } from "./Forma.ts";

// Triângulo retângulo: os dois lados informados formam o ângulo reto
export class Triangulo extends Forma {
    readonly base: number;
    readonly altura: number;

    constructor(base: number, altura: number) {
        super();
        this.base = base;
        this.altura = altura;
    }

    override get tipo(): string {
        return "triangulo";
    }

    override area(): number {
        return (this.base * this.altura) / 2;
    }

    override perimetro(): number {
        return this.base + this.altura + Math.hypot(this.base, this.altura);
    }
}
