import type { Aluno } from "./Aluno.ts";

export class Turma {
    private _alunos: Aluno[] = [];

    get alunos(): readonly Aluno[] {
        return this._alunos;
    }

    matricular(...alunos: Aluno[]): void {
        this._alunos.push(...alunos);
    }

    media(): number {
        if (this._alunos.length === 0) {
            return 0;
        }
        return this._alunos.reduce((soma, aluno) => soma + aluno.media(), 0) / this._alunos.length;
    }
}
