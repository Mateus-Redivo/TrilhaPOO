import { Inteira } from "./Inteira.ts";

export class ComGuia extends Inteira {
    private static readonly ADICIONAL = 12;

    override preco(): number {
        return super.preco() + ComGuia.ADICIONAL;
    }

    override descricao(): string {
        return `${super.descricao()} com guia`;
    }
}
