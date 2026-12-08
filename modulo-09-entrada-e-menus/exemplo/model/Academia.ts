import type { Aluno } from "./Aluno.ts";

// Guarda os alunos. Não pergunta nada nem conhece o menu.
export class Academia {
    private _alunos: Aluno[] = [];

    get alunos(): readonly Aluno[] {
        return this._alunos;
    }

    matricular(aluno: Aluno): void {
        this._alunos.push(aluno);
    }

    // Recebe a posição já conferida e devolve quem saiu
    remover(posicao: number): Aluno | undefined {
        return this._alunos.splice(posicao, 1)[0];
    }
}
