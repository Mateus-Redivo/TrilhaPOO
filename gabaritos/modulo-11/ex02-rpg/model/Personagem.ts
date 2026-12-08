export class Personagem {
    readonly nome: string;
    readonly classe: string;
    readonly nivel: number;
    private _vida = 100;

    constructor(nome: string, classe: string, nivel: number) {
        this.nome = nome;
        this.classe = classe;
        this.nivel = nivel;
    }

    get vida(): number {
        return this._vida;
    }

    // A regra mora aqui, uma vez só: a vida fica sempre entre 0 e 100.
    // protected: as filhas podem pedir a mudança, mas não burlar o limite.
    protected alterarVida(variacao: number): void {
        this._vida = Math.min(100, Math.max(0, this._vida + variacao));
    }

    atacar(dano: number): void {
        if (dano <= 0) {
            console.log("Dano deve ser maior que zero");
            return;
        }
        this.alterarVida(-dano);
        console.log(`${this.nome} sofreu ${dano} de dano, vida restante: ${this._vida}`);
    }

    descansar(horas: number): void {
        if (horas <= 0) {
            console.log("Horas devem ser maiores que zero");
            return;
        }
        this.alterarVida(horas * 5);
        console.log(`${this.nome} descansou por ${horas} horas, vida atual: ${this._vida}`);
    }

    usarHabilidade(): void {
        console.log("O personagem esta usando uma habilidade!");
    }

    exibirInfo(): void {
        console.log(`Nome: ${this.nome}`);
        console.log(`Classe: ${this.classe}`);
        console.log(`Nivel: ${this.nivel}`);
        console.log(`Vida: ${this._vida}`);
    }
}
