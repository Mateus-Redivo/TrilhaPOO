import type { Idioma } from "../types/Idioma.ts";

export class Guia {
    nome: string;
    idiomas: Idioma[];

    constructor(nome: string, idiomas: Idioma[]) {
        this.nome = nome;
        this.idiomas = idiomas;
    }

    fala(idioma: Idioma): boolean {
        return this.idiomas.includes(idioma);
    }
}
