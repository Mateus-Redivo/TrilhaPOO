import { Aluno } from "../model/Aluno.ts";
import { Turma } from "../model/Turma.ts";

const turma = new Turma();
turma.matricular(new Aluno("Ana", 8.5));
turma.matricular(new Aluno("Bruno", 5));
turma.matricular(new Aluno("Carla", 9.2));
turma.matricular(new Aluno("Davi", 4));
turma.matricular(new Aluno("Elisa", 6));

console.log(`Media da turma: ${turma.calcularMedia().toFixed(2)}`);

console.log("\n--- Aprovados ---");
for (const aluno of turma.listarAprovados()) {
    console.log(`${aluno}`);
}

console.log("\n--- Busca ---");
for (const nome of ["Carla", "Fernanda"]) {
    const aluno = turma.buscarPorNome(nome);
    console.log(aluno === undefined ? "Aluno nao encontrado." : `${aluno}`);
}
