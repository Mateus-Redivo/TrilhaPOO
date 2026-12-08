import { AparelhoCozinha } from "./AparelhoCozinha.ts";

export class Geladeira extends AparelhoCozinha {
    private _temperatura = 4;

    // Sem construtor próprio: a classe filha usa o da mãe

    resfriar(graus: number): void {
        if (this._temperatura - graus < -5) {
            console.log("Erro: nao e possivel resfriar abaixo de -5 graus.");
            return;
        }
        this._temperatura -= graus;
        console.log(`Geladeira resfriada para ${this._temperatura} graus.`);
    }

    override exibirInfo(): void {
        super.exibirInfo();
        console.log(`Temperatura atual: ${this._temperatura} graus`);
    }
}
