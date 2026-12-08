// Classe utilitária: junta as regras e os limites delas num endereço só.
// Não guarda dado de ninguém, por isso tudo é static.
export class Validacoes {
    static readonly IDADE_MAXIMA = 150;
    static readonly ALTURA_MINIMA = 0.3;
    static readonly ALTURA_MAXIMA = 3.0;

    // Ninguém precisa de um objeto Validacoes
    private constructor() {}

    static nomeValido(nome: string): boolean {
        return nome.trim() !== "" && !/\d/.test(nome);
    }

    // Dentro de um método static, escreva o nome da classe (e não "this")
    static idadeValida(idade: number): boolean {
        return Number.isInteger(idade) && idade >= 0 && idade <= Validacoes.IDADE_MAXIMA;
    }

    static alturaValida(altura: number): boolean {
        return (
            Number.isFinite(altura) &&
            altura >= Validacoes.ALTURA_MINIMA &&
            altura <= Validacoes.ALTURA_MAXIMA
        );
    }
}
