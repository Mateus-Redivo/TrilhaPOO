export type Situacao = "Aprovado" | "Recuperacao" | "Reprovado";

export class Aluno {
    private static readonly NOTA_DE_APROVACAO = 6;
    private static readonly NOTA_DE_RECUPERACAO = 4;

    readonly nome: string;
    private readonly _notas: readonly number[];

    // O resto do parâmetro (...) junta quantas notas vierem
    constructor(nome: string, ...notas: number[]) {
        this.nome = nome;
        this._notas = notas;
    }

    media(): number {
        if (this._notas.length === 0) {
            return 0;
        }
        return this._notas.reduce((soma, nota) => soma + nota, 0) / this._notas.length;
    }

    // A regra de aprovação existe aqui e em mais lugar nenhum
    get situacao(): Situacao {
        const media = this.media();
        if (media >= Aluno.NOTA_DE_APROVACAO) {
            return "Aprovado";
        }
        if (media >= Aluno.NOTA_DE_RECUPERACAO) {
            return "Recuperacao";
        }
        return "Reprovado";
    }

    toString(): string {
        return `${this.nome}: media ${this.media().toFixed(2)} - ${this.situacao}`;
    }
}
