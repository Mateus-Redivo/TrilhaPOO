export abstract class MeioDeTransporte {
    readonly nome: string;
    protected readonly velocidadeMedia: number;

    constructor(nome: string, velocidadeMedia: number) {
        this.nome = nome;
        this.velocidadeMedia = velocidadeMedia;
    }

    abstract tempoDeViagem(distancia: number): number;

    exibirInfo(): void {
        console.log(`${this.nome} (velocidade media: ${this.velocidadeMedia} km/h)`);
    }
}
