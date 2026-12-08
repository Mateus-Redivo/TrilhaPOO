import { Academia } from "../model/Academia.ts";
import { Aluno } from "../model/Aluno.ts";
import { PLANO } from "../types/Plano.ts";

const academia = new Academia();
academia.matricular(new Aluno("Ana", 25, PLANO.BASICO));
academia.matricular(new Aluno("Bruno", 31, PLANO.PREMIUM));
academia.matricular(new Aluno("Carla", 19, PLANO.BASICO));

console.log(`Quantidade de alunos: ${academia.quantidade}`);

console.log("\n--- Percorrendo com for...of ---");
for (const aluno of academia.alunos) {
    console.log(`${aluno}`);
}

console.log("\n--- Pelo indice ---");
console.log(`Primeiro: ${academia.alunos[0]}`);
console.log(`Ultimo: ${academia.alunos.at(-1)}`);
console.log(`Posicao 10: ${academia.alunos[10]}`);

console.log("\n--- Buscar e filtrar ---");
const achado = academia.buscarPorNome("Bruno");
// O resultado pode ser undefined: confira antes de usar
console.log(achado === undefined ? "Nao encontrado" : `Achei: ${achado}`);
console.log(`No plano basico: ${academia.doPlano(PLANO.BASICO).length}`);

console.log("\n--- Removendo ---");
console.log(`Removeu Bruno? ${academia.desmatricular("Bruno")}`);
console.log(`Removeu Zeca? ${academia.desmatricular("Zeca")}`);
console.log(academia.alunos.map((aluno) => aluno.nome).join(", "));

console.log("\n--- Set: sem repeticao ---");
const planos = new Set(academia.alunos.map((aluno) => aluno.plano));
console.log([...planos].join(", "));

console.log("\n--- Map: busca por chave ---");
const presencas = new Map<string, number>();
presencas.set("Ana", 12);
presencas.set("Carla", 7);
console.log(`Ana: ${presencas.get("Ana")} presencas`);
console.log(`Zeca: ${presencas.get("Zeca") ?? 0} presencas`);
