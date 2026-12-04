export class Retangulo {
    private largura: number;
    private altura: number;

    // Assinaturas de sobrecarga: as três formas de criar um Retangulo
    constructor(largura: number, altura: number);
    constructor(lado: number);
    constructor();

    // Implementação única: precisa aceitar as três formas, então tudo é opcional.
    // Sem argumentos, o primeiro vale 1 (valor padrão).
    constructor(larguraOuLado: number = 1, altura?: number) {
        this.largura = larguraOuLado;
        // Se a altura não veio, é um quadrado: a altura repete o primeiro valor
        this.altura = altura ?? larguraOuLado;
    }

    calcularArea(): number {
        return this.largura * this.altura;
    }

    calcularPerimetro(): number {
        return 2 * (this.largura + this.altura);
    }

    exibirDados(): void {
        console.log(
            `Retangulo [largura=${this.largura.toFixed(1)}, altura=${this.altura.toFixed(1)}, ` +
            `area=${this.calcularArea().toFixed(1)}, perimetro=${this.calcularPerimetro().toFixed(1)}]`
        );
    }
}
