import { createInterface } from "node:readline/promises";
import { Teclado } from "../util/Teclado.ts";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const teclado = new Teclado(rl);

// Cada método só devolve quando o valor é válido
const nome = await teclado.lerTexto("Nome do aluno: ");
const idade = await teclado.lerInteiro("Idade: ", 5, 100);
const plano = await teclado.lerInteiro("Plano (1-Basico, 2-Premium): ", 1, 2);

console.log("\n=== FICHA DO ALUNO ===");
console.log(`Nome: ${nome}`);
console.log(`Idade: ${idade}`);
console.log(`Plano: ${plano === 1 ? "Basico" : "Premium"}`);
rl.close();
