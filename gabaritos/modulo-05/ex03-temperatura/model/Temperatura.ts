export class Temperatura {
    // O ÚNICO dado guardado. Tudo mais é calculado a partir dele.
    private _celsius: number;

    constructor(celsius: number) {
        this._celsius = celsius;
    }

    get celsius(): number {
        return this._celsius;
    }

    set celsius(novoCelsius: number) {
        this._celsius = novoCelsius;
    }

    // Não existe atributo "fahrenheit": o valor é calculado toda vez que alguém
    // lê "t.fahrenheit". Sem "set fahrenheit", a propriedade é só de leitura.
    get fahrenheit(): number {
        return (this._celsius * 9) / 5 + 32;
    }

    // O mesmo vale para kelvin
    get kelvin(): number {
        return this._celsius + 273.15;
    }

    // Reaproveita os getters em vez de repetir as fórmulas
    toString(): string {
        return `Temperatura [celsius=${this.celsius.toFixed(2)}, fahrenheit=${this.fahrenheit.toFixed(2)}, kelvin=${this.kelvin.toFixed(2)}]`;
    }
}
