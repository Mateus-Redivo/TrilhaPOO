export abstract class Forma {
    abstract get tipo(): string;
    abstract area(): number;
    abstract perimetro(): number;

    toString(): string {
        return `${this.tipo}: area=${this.area().toFixed(2)}, perimetro=${this.perimetro().toFixed(2)}`;
    }
}
