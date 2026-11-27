export class Vaga {
    private numero: number;
    private ocupada: boolean;
    private placaOcupante: string;

    constructor(numero: number) {
        this.numero = numero;
        this.ocupada = false;
        this.placaOcupante = "";
    }

    ocupar(placa: string): void {
        if (this.ocupada) {
            console.log(`Vaga ${this.numero} ja esta ocupada.`);
            return;
        }
        this.ocupada = true;
        this.placaOcupante = placa;
        console.log(`Vaga ${this.numero} ocupada pela placa ${placa}.`);
    }

    liberar(): void {
        if (!this.ocupada) {
            console.log(`Vaga ${this.numero} ja esta livre.`);
            return;
        }
        this.ocupada = false;
        this.placaOcupante = "";
        console.log(`Vaga ${this.numero} liberada.`);
    }

    exibirEstado(): void {
        if (this.ocupada) {
            console.log(`Vaga ${this.numero}: ocupada pela placa ${this.placaOcupante}`);
        } else {
            console.log(`Vaga ${this.numero}: livre`);
        }
    }
}
