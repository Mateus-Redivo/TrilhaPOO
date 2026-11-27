import type { Pessoa } from "../../../../modulo-02-por-que-poo/exemplo/versao-procedural/types/Pessoa.ts";
import { descreverResultado } from "../../../../modulo-02-por-que-poo/exemplo/versao-procedural/util/imc.ts";

const duda: Pessoa = { nome: "Duda", peso: 70, altura: 1.75 };
const edu: Pessoa = { nome: "Edu", peso: 0, altura: 1.8 };
const fabi: Pessoa = { nome: "Fabi", peso: 60, altura: 0 };
const gil: Pessoa = { nome: "Gil", peso: 70, altura: 175 };

console.log(descreverResultado(duda));
console.log(descreverResultado(edu));
console.log(descreverResultado(fabi));
console.log(descreverResultado(gil));

gil.altura = 1.75;
console.log(descreverResultado(gil));
