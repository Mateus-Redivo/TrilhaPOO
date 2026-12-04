// Programa principal da versão orientada a objetos.
// Repare como ele ficou curto: apenas ORQUESTRA objetos.
// Toda a lógica de IMC está na classe Pessoa, onde deve estar.
import { Pessoa } from "../model/Pessoa.ts";

// Cada pessoa é um OBJETO independente, com seus próprios dados.
const ana = new Pessoa("Ana", 62.0, 1.65);
const bruno = new Pessoa("Bruno", 98.5, 1.78);
const carla = new Pessoa("Carla", 45.0, 1.62);

console.log("=== Calculadora de IMC (versao POO) ===");
console.log(ana.descreverResultado());
console.log(bruno.descreverResultado());
console.log(carla.descreverResultado());

// Mais uma pessoa? Basta mais um `new Pessoa(...)`.
// Nenhuma função precisou mudar e nenhuma variável nova foi inventada.
