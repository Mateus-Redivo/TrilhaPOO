import { AbatimentoFixo } from "./AbatimentoFixo.ts";
import { Atividade } from "./Atividade.ts";

export class Palestra extends Atividade {
    constructor(titulo: string, horario: string) {
        super(titulo, horario, new AbatimentoFixo(5));
    }

    override preco(): number {
        return 15;
    }
}
