import { Forma } from "./Forma.ts";

export class Retangulo extends Forma {
    readonly largura: number;
    readonly altura: number;

    constructor(largura: number, altura: number, cor: string) {
        super(cor);
        this.largura = largura;
        this.altura = altura;
    }

    override get nome(): string {
        return "Retangulo";
    }

    override area(): number {
        return this.largura * this.altura;
    }

    override perimetro(): number {
        return 2 * (this.largura + this.altura);
    }
}
