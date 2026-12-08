import type { Aluno } from "./Aluno.ts";

export class ListaDePresenca {
    // A chave é a identidade do aluno: a repetição fica impossível
    private _presentes = new Map<string, Aluno>();

    registrar(aluno: Aluno): void {
        if (this._presentes.has(aluno.matricula)) {
            console.log(`Aluno com matricula ${aluno.matricula} ja registrou presenca.`);
            return;
        }
        this._presentes.set(aluno.matricula, aluno);
        console.log(`Presenca registrada: ${aluno}`);
    }

    // static: trabalha só com a lista recebida
    static removerDuplicatas(alunos: readonly Aluno[]): Aluno[] {
        const unicos = new Map<string, Aluno>();
        for (const aluno of alunos) {
            // Só guarda a primeira ocorrência de cada matrícula
            if (!unicos.has(aluno.matricula)) {
                unicos.set(aluno.matricula, aluno);
            }
        }
        return [...unicos.values()];
    }
}
