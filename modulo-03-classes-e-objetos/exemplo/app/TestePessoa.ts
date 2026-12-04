import { Pessoa } from "../model/Pessoa.ts";

// Cada "new" cria um objeto independente, com seus próprios dados
const maria = new Pessoa("Maria", 30, 1.65);
const joao = new Pessoa("Joao", 25, 1.78);

maria.saudacao();
joao.saudacao();

console.log("\n--- Dados ---");
maria.exibirDados();
joao.exibirDados();

console.log("\n--- Prova de independencia entre objetos ---");
maria.fazerAniversario();
// Repare: a idade de joao NÃO mudou, mesmo os dois sendo Pessoa
maria.exibirDados();
joao.exibirDados();

// Experimente: crie uma terceira Pessoa aqui e prove que ela
// também é independente das outras duas.
