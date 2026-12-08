import { Aluno } from "../model/Aluno.ts";

const ana = new Aluno("001", "Ana");
const anaDeNovo = new Aluno("001", "Ana");
const apelido = ana;

console.log("=== 1. Referencias ===");
console.log(`ana === anaDeNovo -> ${ana === anaDeNovo}`);
console.log(`ana === apelido   -> ${ana === apelido}`);
apelido.nome = "Ana Paula";
console.log(`Mudei pelo apelido, e a ana virou: ${ana.nome}`);

console.log("\n=== 2. Identidade ===");
console.log(`ana.mesmoAluno(anaDeNovo) -> ${ana.mesmoAluno(anaDeNovo)}`);

console.log("\n=== 3. Listas comparam referencias ===");
const turma = [ana];
console.log(`includes(anaDeNovo) -> ${turma.includes(anaDeNovo)}`);
console.log(`some(mesmoAluno)    -> ${turma.some((a) => a.mesmoAluno(anaDeNovo))}`);

console.log("\n=== 4. Set tambem ===");
const conjunto = new Set([ana, anaDeNovo]);
console.log(`Set com os dois objetos: ${conjunto.size}`);

console.log("\n=== 5. Map pela chave resolve ===");
const porMatricula = new Map<string, Aluno>();
porMatricula.set(ana.matricula, ana);
porMatricula.set(anaDeNovo.matricula, anaDeNovo);
console.log(`Map pela matricula: ${porMatricula.size}`);

console.log("\n=== 6. Espalhar um objeto nao copia a classe ===");
const copia = { ...ana };
console.log(`copia instanceof Aluno -> ${copia instanceof Aluno}`);
console.log(Object.keys(copia).join(", "));
