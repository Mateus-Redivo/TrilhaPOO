import type { Plano } from "../types/Plano.ts";
import type { Aluno } from "./Aluno.ts";

// A classe é dona da lista: quem está de fora usa os métodos, não a lista
export class Academia {
    private _alunos: Aluno[] = [];

    matricular(aluno: Aluno): void {
        this._alunos.push(aluno);
    }

    get quantidade(): number {
        return this._alunos.length;
    }

    // "readonly Aluno[]": quem recebe pode ler e percorrer, não pode dar push
    get alunos(): readonly Aluno[] {
        return this._alunos;
    }

    buscarPorNome(nome: string): Aluno | undefined {
        return this._alunos.find((aluno) => aluno.nome === nome);
    }

    doPlano(plano: Plano): Aluno[] {
        return this._alunos.filter((aluno) => aluno.plano === plano);
    }

    // Devolve true se removeu e false se não havia ninguém com esse nome
    desmatricular(nome: string): boolean {
        const posicao = this._alunos.findIndex((aluno) => aluno.nome === nome);
        if (posicao === -1) {
            return false;
        }
        this._alunos.splice(posicao, 1);
        return true;
    }
}
