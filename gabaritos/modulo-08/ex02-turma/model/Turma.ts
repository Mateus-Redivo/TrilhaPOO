import type { Aluno } from "./Aluno.ts";

export class Turma {
    private _alunos: Aluno[] = [];

    matricular(aluno: Aluno): void {
        this._alunos.push(aluno);
    }

    calcularMedia(): number {
        // Sem esta conferência, a turma vazia daria 0 / 0, que é NaN
        if (this._alunos.length === 0) {
            return 0;
        }
        let soma = 0;
        for (const aluno of this._alunos) {
            soma += aluno.notaFinal;
        }
        return soma / this._alunos.length;
    }

    // filter sempre devolve uma lista nova
    listarAprovados(): Aluno[] {
        return this._alunos.filter((aluno) => aluno.foiAprovado());
    }

    buscarPorNome(nome: string): Aluno | undefined {
        return this._alunos.find((aluno) => aluno.nome === nome);
    }
}
