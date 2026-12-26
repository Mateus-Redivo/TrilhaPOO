import type { Idioma } from "../types/Idioma.ts";
import type { Guia } from "./Guia.ts";

export class Visita {
    guia: Guia;
    horario: string;
    vagas: number;

    constructor(guia: Guia, horario: string, vagas: number) {
        this.guia = guia;
        this.horario = horario;
        this.vagas = vagas;
    }

    inscrever(idioma: Idioma, pessoas: number): string {
        if (!this.guia.fala(idioma)) {
            return "Guia nao atende nesse idioma";
        }
        if (pessoas <= 0 || pessoas > this.vagas) {
            return "Sem vagas";
        }
        this.vagas -= pessoas;
        return "Inscricao feita";
    }

    resumo(): string {
        return `${this.guia.nome} as ${this.horario}: ${this.vagas} vaga(s)`;
    }
}
