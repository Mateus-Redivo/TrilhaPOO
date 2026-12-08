import type { Gravavel } from "../types/Gravavel.ts";

export class Microfone implements Gravavel {
    readonly nome: string;

    constructor(nome: string) {
        this.nome = nome;
    }

    gravar(conteudo: string): void {
        console.log(`${this.nome} gravando: ${conteudo}`);
    }
}
