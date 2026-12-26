export class Regras {
    static nomeValido(nome: string): boolean {
        return nome.trim() !== "";
    }

    static quantidadeValida(n: number): boolean {
        return Number.isInteger(n) && n > 0;
    }
}
