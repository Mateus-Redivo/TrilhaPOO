import { Aluno } from "../model/Aluno.ts";
import { Turma } from "../model/Turma.ts";

// Mesmo comportamento da versão "antes"; aqui só se montam objetos e se delega
const turma = new Turma();
turma.matricular(
    new Aluno("Ana", 8, 6.5, 9),
    new Aluno("Bruno", 5, 4.5, 6),
    new Aluno("Carla", 3, 2.5, 4),
);

console.log("=== SISTEMA DE NOTAS ===\n");
for (const aluno of turma.alunos) {
    console.log(`${aluno}`);
}
console.log(`\nMedia da turma: ${turma.media().toFixed(2)}`);
