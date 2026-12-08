export class Veiculo {
    readonly marca: string;
    readonly modelo: string;
    readonly ano: number;
    // protected: as classes filhas enxergam, o resto do programa não
    protected _velocidade = 0;

    constructor(marca: string, modelo: string, ano: number) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    get velocidade(): number {
        return this._velocidade;
    }

    acelerar(incremento: number): void {
        this._velocidade += incremento;
        console.log(`Acelerando... Velocidade atual: ${this._velocidade} km/h`);
    }

    frear(decremento: number): void {
        this._velocidade = Math.max(0, this._velocidade - decremento);
        console.log(`Freando... Velocidade atual: ${this._velocidade} km/h`);
    }

    fazerBarulho(): void {
        console.log("O veiculo esta fazendo barulho!");
    }

    exibirInfo(): void {
        console.log(`Marca: ${this.marca}`);
        console.log(`Modelo: ${this.modelo}`);
        console.log(`Ano: ${this.ano}`);
        console.log(`Velocidade: ${this._velocidade} km/h`);
    }
}
