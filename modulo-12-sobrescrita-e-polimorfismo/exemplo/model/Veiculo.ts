export class Veiculo {
    readonly modelo: string;
    protected _velocidade = 0;

    constructor(modelo: string) {
        this.modelo = modelo;
    }

    acelerar(incremento: number): void {
        this._velocidade += incremento;
        console.log(`${this.modelo} a ${this._velocidade} km/h`);
    }

    // Valor padrão: duas formas de chamar, um corpo só
    buzinar(vezes = 1): void {
        console.log(`${this.modelo}: ${"Bi! ".repeat(vezes).trim()}`);
    }
}
