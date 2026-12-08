export class Eletrodomestico {
    readonly marca: string;
    readonly voltagem: 110 | 220;
    private _ligado = false;

    constructor(marca: string, voltagem: 110 | 220) {
        this.marca = marca;
        this.voltagem = voltagem;
    }

    ligar(): void {
        this._ligado = true;
        console.log(`${this.marca} ligado.`);
    }

    desligar(): void {
        this._ligado = false;
        console.log(`${this.marca} desligado.`);
    }

    exibirInfo(): void {
        console.log(`Marca: ${this.marca} | Voltagem: ${this.voltagem}V | Ligado: ${this._ligado ? "sim" : "nao"}`);
    }
}
