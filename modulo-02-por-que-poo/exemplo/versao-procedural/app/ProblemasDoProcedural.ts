// O QUE AINDA DÁ ERRADO no estilo procedural, mesmo bem escrito.
// Verifique (npx tsc --noEmit) e execute: o tsc NÃO reclama de nada
// e o node também não. Mas o resultado impresso é absurdo.
import type { Pessoa } from "../types/Pessoa.ts";
import { descreverResultado } from "../util/imc.ts";

const ana: Pessoa = { nome: "Ana", peso: 62.0, altura: 1.65 };
console.log(descreverResultado(ana));

// Problema 1: qualquer parte do programa pode deixar o dado inválido.
ana.peso = -62;
console.log(descreverResultado(ana));

// Problema 2: nada impede de CRIAR um registro inválido.
const zeca: Pessoa = { nome: "Zeca", peso: 80, altura: 0 };
console.log(descreverResultado(zeca));

// Problema 3 (de leitura, não de execução): nada liga as funções de
// util/imc.ts ao tipo Pessoa. Quem lê o tipo não descobre que existem
// calcularImc() e classificarImc(), e quem esquece de chamá-las não é avisado.
