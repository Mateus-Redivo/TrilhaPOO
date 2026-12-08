import type { Compartilhavel } from "../types/Compartilhavel.ts";
import type { Estudio } from "../types/Estudio.ts";
import { VOLUME_MAXIMO } from "../types/Reproduzivel.ts";

export class Smartphone implements Estudio, Compartilhavel {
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

    gravar(conteudo: string): void {
        console.log(`${this.nome} gravando: ${conteudo}`);
    }

    compartilhar(destino: string): void {
        console.log(`${this.nome} compartilhando com ${destino}`);
    }
}
