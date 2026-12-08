import { Veiculo } from "./Veiculo.ts";

export class Carro extends Veiculo {
    readonly portas: number;
    readonly combustivel: string;

    constructor(marca: string, modelo: string, ano: number, portas: number, combustivel: string) {
        super(marca, modelo, ano); // A mãe monta a parte dela antes de existir o this
        this.portas = portas;
        this.combustivel = combustivel;
    }

    override acelerar(incremento: number): void {
        console.log(`Carro ${this.marca} ${this.modelo} esta acelerando...`);
        super.acelerar(incremento);
    }

    override exibirInfo(): void {
        super.exibirInfo();
        console.log(`Portas: ${this.portas}`);
        console.log(`Combustivel: ${this.combustivel}`);
    }

    // Só o Carro tem
    tocarBuzina(): void {
        console.log("Bi bi!");
    }
}
