import type { Atividade } from "./Atividade.ts";

export class Programacao {
    private atividades = new Map<string, Atividade>();

    adicionar(atividade: Atividade): boolean {
        if (this.atividades.has(atividade.chave)) {
            return false;
        }
        this.atividades.set(atividade.chave, atividade);
        return true;
    }

    imprimir(): void {
        for (const atividade of this.atividades.values()) {
            console.log(`${atividade.horario} ${atividade.titulo}: R$ ${atividade.preco()} | terca R$ ${atividade.precoDeTerca()}`);
        }
    }
}
