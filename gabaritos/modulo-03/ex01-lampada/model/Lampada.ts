export class Lampada {
    private nome: string;
    private ligada: boolean;
    private intensidade: number;

    constructor(nome: string) {
        this.nome = nome;
        this.ligada = false;
        this.intensidade = 0;
    }

    ligar(): void {
        this.ligada = true;
        this.intensidade = 100;
        console.log(`${this.nome} ligada. Intensidade: ${this.intensidade}.`);
    }

    desligar(): void {
        if (!this.ligada) {
            console.log(`${this.nome} ja estava desligada.`);
            return;
        }
        this.ligada = false;
        this.intensidade = 0;
        console.log(`${this.nome} desligada.`);
    }

    ajustarIntensidade(valor: number): void {
        if (!this.ligada) {
            console.log(`${this.nome} esta desligada, nao da para ajustar intensidade.`);
            return;
        }
        this.intensidade = valor;
        console.log(`${this.nome}: intensidade ajustada para ${this.intensidade}.`);
    }

    exibirEstado(): void {
        const estado = this.ligada ? "ligada" : "desligada";
        console.log(`Lampada ${this.nome}: ${estado}, intensidade ${this.intensidade}`);
    }
}
