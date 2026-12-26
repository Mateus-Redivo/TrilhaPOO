import type { Promocao } from "../types/Promocao.ts";

export abstract class Atividade {
    readonly titulo: string;
    readonly horario: string;
    private promocao: Promocao;

    constructor(titulo: string, horario: string, promocao: Promocao) {
        this.titulo = titulo;
        this.horario = horario;
        this.promocao = promocao;
    }

    abstract preco(): number;

    precoDeTerca(): number {
        return this.promocao.precoDeTerca(this.preco());
    }

    get chave(): string {
        return `${this.titulo}|${this.horario}`;
    }
}
