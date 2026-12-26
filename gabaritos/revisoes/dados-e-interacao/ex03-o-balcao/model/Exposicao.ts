export class Exposicao {
    readonly nome: string;
    private vagas = 20;

    constructor(nome: string) {
        this.nome = nome;
    }

    reservar(n: number): boolean {
        if (n <= 0 || n > this.vagas) {
            return false;
        }
        this.vagas -= n;
        return true;
    }

    toString(): string {
        return `${this.nome} (${this.vagas} vagas)`;
    }
}
