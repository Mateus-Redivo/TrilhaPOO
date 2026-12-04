import { Pessoa } from "../model/Pessoa.ts";

const pessoa = new Pessoa("Davi", 20, 1.75);

// Método comum
pessoa.saudacao();

// toString() entra em ação quando o objeto vira texto:
console.log(`Texto com template: ${pessoa}`);
console.log("Texto com +: " + pessoa);
console.log(String(pessoa));

// Cuidado: console.log(objeto) NÃO chama toString(). O Node mostra os campos
// guardados (repare nos nomes com "_"). Para usar o toString, vire texto antes.
console.log(pessoa);

// Lendo pelo getter: parece um atributo, mas roda o "get nome()"
console.log("Nome (via getter): " + pessoa.nome);

// Escrevendo pelo setter: parece uma atribuição, mas roda o "set nome(x)"
pessoa.nome = "Joao";
console.log("Nome modificado (via setter): " + pessoa.nome);

pessoa.idade = 35;
console.log("Pessoa apos modificacoes: " + pessoa);

// Experimente: tente escrever pessoa._nome = "Ana" aqui.
// O tsc vai recusar: o campo guardado é private. O único caminho é pessoa.nome.
