import { Atividade } from "./Atividade.ts";
import { MetadeDoPreco } from "./MetadeDoPreco.ts";

export class Oficina extends Atividade {
    constructor(titulo: string, horario: string) {
        super(titulo, horario, new MetadeDoPreco());
    }

    override preco(): number {
        return 30;
    }
}
