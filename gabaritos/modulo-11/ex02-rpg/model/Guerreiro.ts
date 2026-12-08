import { Personagem } from "./Personagem.ts";

export class Guerreiro extends Personagem {
    readonly arma: string;
    readonly armadura: boolean;

    constructor(nome: string, nivel: number, arma: string, armadura: boolean) {
        super(nome, "Guerreiro", nivel); // A classe é fixa: ninguém precisa informar
        this.arma = arma;
        this.armadura = armadura;
    }

    override usarHabilidade(): void {
        console.log("Golpe devastador!");
    }

    override atacar(dano: number): void {
        console.log(`Guerreiro ${this.nome} esta sendo atacado...`);
        super.atacar(dano);
    }

    override exibirInfo(): void {
        super.exibirInfo();
        console.log(`Arma: ${this.arma}`);
        console.log(`Armadura: ${this.armadura ? "Equipada" : "Nao equipada"}`);
    }

    defender(): void {
        this.alterarVida(-10);
        console.log(`${this.nome} esta defendendo! Vida: ${this.vida}`);
    }

    berrar(): void {
        console.log("O guerreiro esta berrando de raiva!");
    }
}
