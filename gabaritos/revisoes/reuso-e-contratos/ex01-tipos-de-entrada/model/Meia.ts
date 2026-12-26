import { Entrada } from "./Entrada.ts";

export class Meia extends Entrada {
    override preco(): number {
        return this.precoBase / 2;
    }

    override descricao(): string {
        return "Meia";
    }
}
