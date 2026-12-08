import { Veiculo } from "./Veiculo.ts";

export class Moto extends Veiculo {
    readonly cilindradas: number;
    readonly temBau: boolean;

    constructor(marca: string, modelo: string, ano: number, cilindradas: number, temBau: boolean) {
        super(marca, modelo, ano);
        this.cilindradas = cilindradas;
        this.temBau = temBau;
    }

    override fazerBarulho(): void {
        console.log("Vrum vrum vrum!");
    }

    override exibirInfo(): void {
        super.exibirInfo();
        console.log(`Cilindradas: ${this.cilindradas}`);
        console.log(`Tem bau: ${this.temBau ? "Sim" : "Nao"}`);
    }

    empinar(): void {
        if (this.velocidade <= 20) {
            console.log("Velocidade baixa demais para empinar: acelere acima de 20 km/h.");
            return;
        }
        console.log("A moto empinou! Segura firme!");
    }
}
