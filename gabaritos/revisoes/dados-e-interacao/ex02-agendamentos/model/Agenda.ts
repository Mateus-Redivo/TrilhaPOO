import type { Agendamento } from "./Agendamento.ts";

export class Agenda {
    private itens: Agendamento[] = [];

    agendar(novo: Agendamento): boolean {
        if (this.itens.find((item) => item.mesmaVaga(novo)) !== undefined) {
            return false;
        }
        this.itens.push(novo);
        return true;
    }

    cancelar(alvo: Agendamento): boolean {
        for (const [posicao, item] of this.itens.entries()) {
            if (item.mesmaVaga(alvo)) {
                this.itens.splice(posicao, 1);
                return true;
            }
        }
        return false;
    }

    diasOcupados(): number {
        const dias = new Set<string>();
        for (const item of this.itens) {
            dias.add(item.dia);
        }
        return dias.size;
    }

    listar(): void {
        for (const item of this.itens) {
            console.log(`${item}`);
        }
    }
}
