import { Pessoa } from "../model/Pessoa.ts";
import { Validacoes } from "../util/Validacoes.ts";

console.log("=== 1. Antes de existir qualquer objeto ===");
console.log(`Altura padrao: ${Pessoa.ALTURA_PADRAO}`);
console.log(`Pessoas criadas: ${Pessoa.totalCriadas}`);

console.log("\n=== 2. Cada objeto soma no mesmo contador ===");
const davi = new Pessoa("Davi", 20);
const lia = new Pessoa("Lia", 9, 1.35);
console.log(`${davi}`);
console.log(`${lia}`);
console.log(`Pessoas criadas: ${Pessoa.totalCriadas}`);

console.log("\n=== 3. A regra continua protegendo os setters ===");
davi.idade = -50;
davi.nome = "Davi123";
console.log(`Depois dos ataques: ${davi}`);

console.log("\n=== 4. Metodo static: sem new ===");
console.log(`idadeValida(30)  -> ${Validacoes.idadeValida(30)}`);
console.log(`idadeValida(-50) -> ${Validacoes.idadeValida(-50)}`);

console.log("\n=== 5. Valores de um conjunto fechado ===");
console.log(`${davi.nome}: ${davi.faixaEtaria}`);
console.log(`${lia.nome}: ${lia.faixaEtaria}`);
