import { Entrada } from "./Entrada.ts";

export class Inteira extends Entrada {
    override preco(): number {
        return this.precoBase;
    }

    override descricao(): string {
        return "Inteira";
    }
}
