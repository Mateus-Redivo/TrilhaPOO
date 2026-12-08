import { Animal } from "./Animal.ts";

export class Passaro extends Animal {
    readonly voa: boolean;

    constructor(nome: string, idade: number, voa: boolean) {
        super(nome, idade);
        this.voa = voa;
    }

    override som(): string {
        return "Piu piu!";
    }

    override exibirInfo(): void {
        super.exibirInfo();
        console.log(`Voa: ${this.voa ? "sim" : "nao"}`);
    }
}
