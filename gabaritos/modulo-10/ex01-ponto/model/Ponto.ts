export class Ponto {
    readonly x: number;
    readonly y: number;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    // Aceita undefined para quem vem de um find ou de um get
    igualA(outro: Ponto | undefined): boolean {
        return outro !== undefined && this.x === outro.x && this.y === outro.y;
    }

    // Objeto imutável: mover cria outro ponto em vez de alterar este
    movido(dx: number, dy: number): Ponto {
        return new Ponto(this.x + dx, this.y + dy);
    }

    toString(): string {
        return `(${this.x}, ${this.y})`;
    }
}
