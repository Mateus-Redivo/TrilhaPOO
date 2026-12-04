import { Pessoa } from "../model/Pessoa.ts";

// Mesmo constructor, argumentos diferentes: o terceiro é opcional
const davi = new Pessoa("Davi", 20);
console.log("--- Sem altura: vale o valor padrao ---");
davi.exibirDados();

const ana = new Pessoa("Ana", 30, 1.65);
console.log("\n--- Com altura: vale a que foi passada ---");
ana.exibirDados();

// Método estático de fábrica: o nome conta o que está sendo criado
const padrao = Pessoa.anonima();
console.log("\n--- Fabrica Pessoa.anonima() ---");
padrao.exibirDados();

davi.saudacao();

// Experimente: troque Pessoa.anonima() por padrao.anonima() e leia o que o tsc responde.
