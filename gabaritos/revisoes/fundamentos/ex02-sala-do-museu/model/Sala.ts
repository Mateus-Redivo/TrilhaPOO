export class Sala {
    nome: string;
    capacidade: number;
    visitantes: number;

    constructor(nome: string, capacidade: number) {
        this.nome = nome;
        this.capacidade = capacidade;
        this.visitantes = 0;
    }

    vagas(): number {
        return this.capacidade - this.visitantes;
    }

    entrar(quantidade: number): boolean {
        if (quantidade <= 0 || quantidade > this.vagas()) {
            return false;
        }
        this.visitantes += quantidade;
        return true;
    }

    sair(quantidade: number): boolean {
        if (quantidade <= 0 || quantidade > this.visitantes) {
            return false;
        }
        this.visitantes -= quantidade;
        return true;
    }
}
