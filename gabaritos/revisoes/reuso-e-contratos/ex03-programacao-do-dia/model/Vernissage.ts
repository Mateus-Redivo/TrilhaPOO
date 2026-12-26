import { Atividade } from "./Atividade.ts";
import { SemPromocao } from "./SemPromocao.ts";

export class Vernissage extends Atividade {
    constructor(titulo: string, horario: string) {
        super(titulo, horario, new SemPromocao());
    }

    override preco(): number {
        return 50;
    }
}
