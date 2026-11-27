import type { Aluno } from "../types/Aluno.ts";
import { descreverBoletim, gerarBoletim } from "../util/boletim.ts";

// Passo 3 da receita: o programa monta os dados e usa as funções.
// A lista é do tipo Aluno[] ("lista de Aluno"): o tsc confere cada elemento.
const turma: Aluno[] = [
    { nome: "Ana", notas: [8, 9, 7.5] },
    { nome: "Bruno", notas: [5, 6, 4.5], observacao: "precisa de reforco" },
    { nome: "Carla", notas: [3, 4, 2] },
];

console.log("=== Boletim da turma ===");
for (const aluno of turma) {
    const boletim = gerarBoletim(aluno);
    console.log(descreverBoletim(boletim));

    // observacao é opcional: pode ser undefined. Precisamos checar antes de usar.
    if (aluno.observacao !== undefined) {
        console.log(`  Observacao: ${aluno.observacao}`);
    }
}
