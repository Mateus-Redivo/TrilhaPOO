// O QUE AINDA DA ERRADO no estilo procedural, mesmo bem escrito.
// Verifique (npx tsc --noEmit) e execute: o tsc NAO reclama de nada
// e o node tambem nao. Mas o resultado impresso e absurdo.
import type { Pessoa } from "../types/Pessoa.ts";
import { descreverResultado } from "../util/imc.ts";

const ana: Pessoa = { nome: "Ana", peso: 62.0, altura: 1.65 };
console.log(descreverResultado(ana));

// Problema 1: qualquer parte do programa pode deixar o dado invalido.
ana.peso = -62;
console.log(descreverResultado(ana));

// Problema 2: nada impede de CRIAR um registro invalido.
const zeca: Pessoa = { nome: "Zeca", peso: 80, altura: 0 };
console.log(descreverResultado(zeca));

// Problema 3 (de leitura, nao de execucao): nada liga as funcoes de
// util/imc.ts ao tipo Pessoa. Quem le o tipo nao descobre que existem
// calcularImc() e classificarImc(), e quem esquece de chama-las nao e avisado.
