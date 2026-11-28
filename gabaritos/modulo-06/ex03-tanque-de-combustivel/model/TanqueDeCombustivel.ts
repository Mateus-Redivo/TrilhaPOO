export class TanqueDeCombustivel {
    private _capacidadeMaxima: number;
    private _nivelAtual: number = 0;

    constructor(capacidadeMaxima: number) {
        // !(x > 0) tambem pega NaN
        if (!Number.isFinite(capacidadeMaxima) || !(capacidadeMaxima > 0)) {
            console.log(`Aviso: capacidade invalida (${capacidadeMaxima}). Usando 50.00 litros.`);
            this._capacidadeMaxima = 50;
        } else {
            this._capacidadeMaxima = capacidadeMaxima;
        }
    }

    abastecer(litros: number): void {
        if (!Number.isFinite(litros) || litros <= 0) {
            console.log("Erro: informe um numero positivo de litros para abastecer.");
            return;
        }
        const excedente = this._nivelAtual + litros - this._capacidadeMaxima;
        if (excedente > 0) {
            console.log(
                `Erro: abastecer ${litros.toFixed(2)} litros excederia a capacidade em ${excedente.toFixed(2)} litros.`,
            );
            return;
        }
        this._nivelAtual += litros;
        console.log(`Abastecido com ${litros.toFixed(2)} litros.`);
    }

    consumir(litros: number): void {
        if (!Number.isFinite(litros) || litros <= 0) {
            console.log("Erro: informe um numero positivo de litros para consumir.");
            return;
        }
        if (litros > this._nivelAtual) {
            console.log(
                `Erro: consumir ${litros.toFixed(2)} litros deixaria o tanque negativo (nivel atual: ${this._nivelAtual.toFixed(2)}).`,
            );
            return;
        }
        this._nivelAtual -= litros;
        console.log(`Consumidos ${litros.toFixed(2)} litros.`);
    }

    // So getters: o nivel muda apenas por abastecer() e consumir(),
    // e a capacidade e definida uma unica vez, no construtor.
    get nivelAtual(): number {
        return this._nivelAtual;
    }

    get capacidadeMaxima(): number {
        return this._capacidadeMaxima;
    }

    toString(): string {
        const percentual = (this._nivelAtual / this._capacidadeMaxima) * 100;
        return `Tanque [nivelAtual=${this._nivelAtual.toFixed(2)}, capacidadeMaxima=${this._capacidadeMaxima.toFixed(2)}, percentualCheio=${percentual.toFixed(2)}%]`;
    }
}
