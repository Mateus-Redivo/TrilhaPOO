import { Vaga } from "./Vaga.ts";

export class Estacionamento {
    private nome: string;
    private vaga1: Vaga;
    private vaga2: Vaga;
    private vaga3: Vaga;

    constructor(nome: string) {
        this.nome = nome;
        this.vaga1 = new Vaga(1);
        this.vaga2 = new Vaga(2);
        this.vaga3 = new Vaga(3);
    }

    // Repare: não precisamos perguntar a nenhuma Vaga qual é o seu número
    // (isso exigiria um getter). O Estacionamento já sabe, porque foi ele
    // mesmo quem criou cada vaga com aquele número no construtor.
    estacionarEm(numeroDaVaga: number, placa: string): void {
        if (numeroDaVaga === 1) {
            this.vaga1.ocupar(placa);
        } else if (numeroDaVaga === 2) {
            this.vaga2.ocupar(placa);
        } else if (numeroDaVaga === 3) {
            this.vaga3.ocupar(placa);
        } else {
            console.log(`Nao existe vaga numero ${numeroDaVaga} em ${this.nome}.`);
        }
    }

    liberarVaga(numeroDaVaga: number): void {
        if (numeroDaVaga === 1) {
            this.vaga1.liberar();
        } else if (numeroDaVaga === 2) {
            this.vaga2.liberar();
        } else if (numeroDaVaga === 3) {
            this.vaga3.liberar();
        } else {
            console.log(`Nao existe vaga numero ${numeroDaVaga} em ${this.nome}.`);
        }
    }

    exibirTodasAsVagas(): void {
        this.vaga1.exibirEstado();
        this.vaga2.exibirEstado();
        this.vaga3.exibirEstado();
    }
}
