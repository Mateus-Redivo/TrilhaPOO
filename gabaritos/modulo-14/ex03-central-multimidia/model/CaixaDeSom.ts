import { VOLUME_MAXIMO, type Reproduzivel } from "../types/Reproduzivel.ts";

// Interface e não classe abstrata: caixa, microfone e celular não são parentes
export class CaixaDeSom implements Reproduzivel {
    readonly nome: string;

    constructor(nome: string) {
        this.nome = nome;
    }

    tocar(): void {
        console.log(`${this.nome} tocando (volume maximo: ${VOLUME_MAXIMO})`);
    }

    pausar(): void {
        console.log(`${this.nome} pausou`);
    }
}
