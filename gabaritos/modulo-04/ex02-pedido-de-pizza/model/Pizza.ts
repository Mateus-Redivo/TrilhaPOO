import type { Tamanho } from "../types/Tamanho.ts";

export class Pizza {
    private sabor: string;
    private tamanho: Tamanho;
    private quantidadeFatias: number;

    // Aqui basta VALOR PADRAO, sem assinaturas de sobrecarga: os tres jeitos de
    // criar so diferem em quantos argumentos faltam, e o que falta tem valor padrao.
    //   new Pizza("Calabresa", "grande")
    //   new Pizza("Marguerita")   -> tamanho vira "media"
    //   new Pizza()               -> "Mussarela", "media"
    constructor(sabor: string = "Mussarela", tamanho: Tamanho = "media") {
        this.sabor = sabor;
        this.tamanho = tamanho;
        this.quantidadeFatias = this.calcularFatias(tamanho);
    }

    // O switch cobre os tres valores do tipo Tamanho: nao precisa de "valor inesperado"
    private calcularFatias(tamanho: Tamanho): number {
        switch (tamanho) {
            case "pequena":
                return 4;
            case "media":
                return 6;
            case "grande":
                return 8;
        }
    }

    // Metodo comum que devolve um valor (ainda nao e o getter do modulo 05)
    obterQuantidadeFatias(): number {
        return this.quantidadeFatias;
    }

    exibirDados(): void {
        console.log(`Pizza: ${this.sabor} | Tamanho: ${this.tamanho} | Fatias: ${this.quantidadeFatias}`);
    }
}
