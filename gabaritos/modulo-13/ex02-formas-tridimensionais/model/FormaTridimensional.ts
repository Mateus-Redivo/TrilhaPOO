export abstract class FormaTridimensional {
    abstract get nome(): string;
    abstract volume(): number;
    abstract areaDaSuperficie(): number;

    exibirInfo(): void {
        console.log(`${this.nome} | volume: ${this.volume().toFixed(2)} | area: ${this.areaDaSuperficie().toFixed(2)}`);
    }
}
