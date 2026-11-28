import { Pessoa } from "../model/Pessoa.ts";

// Ataca o objeto direto, sem menu e sem digitacao, exatamente como qualquer
// outro trecho do sistema poderia fazer. E contra isso que a validacao protege.

console.log("=== 1. Objeto valido ===");
const ana = new Pessoa("Ana", 30, 1.65);
console.log(`${ana}`);

console.log("\n=== 2. Ataque pelos setters ===");
ana.idade = -50;
ana.idade = 200;
ana.nome = "";
ana.nome = "Ana123";
ana.altura = 0.1;
console.log(`Depois dos ataques: ${ana}`);
console.log("A Ana continua intacta: nenhum valor invalido entrou.");

console.log("\n=== 3. Ataque com valores que o tipo number aceita ===");
// Para o tsc, NaN e 30.5 sao number. Quem barra e a regra do setter.
ana.idade = NaN;
ana.idade = 30.5;
ana.altura = Infinity;
console.log(`Depois do ataque: ${ana}`);

console.log("\n=== 4. Ataque pelo construtor ===");
// Validar so no setter nao bastaria: sem validacao no construtor,
// o objeto ja nasceria estragado e a validacao viraria decoracao.
const suspeito = new Pessoa("Joao123", 200, 5.0);
console.log(`Objeto criado com dados invalidos: ${suspeito}`);
console.log("Repare: ele nasceu com valores seguros, nao com os invalidos.");

console.log("\n=== 5. Valores validos continuam passando ===");
ana.idade = 31;
ana.altura = 1.66;
console.log(`${ana}`);
ana.saudacao();
