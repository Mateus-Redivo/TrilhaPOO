// ETAPA 2 do estilo procedural: registros tipados + funcoes.
// Esta e a MELHOR versao procedural que da para escrever com o que
// voce aprendeu no modulo 01. Leia com atencao: ela esta bem escrita.
import type { Pessoa } from "../types/Pessoa.ts";
import { descreverResultado } from "../util/imc.ts";

const turma: Pessoa[] = [
    { nome: "Ana", peso: 62.0, altura: 1.65 },
    { nome: "Bruno", peso: 98.5, altura: 1.78 },
    { nome: "Carla", peso: 45.0, altura: 1.62 },
];

console.log("=== Calculadora de IMC (registros + funcoes) ===");
for (const pessoa of turma) {
    console.log(descreverResultado(pessoa));
}
