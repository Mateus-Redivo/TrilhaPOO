import { Livro } from "../model/Livro.ts";
import { Usuario } from "../model/Usuario.ts";

console.log("=== SISTEMA DE BIBLIOTECA ===");
console.log();

// 1. Criando livros
console.log("1. Criando livros:");
const livro1 = new Livro("Programacao em TypeScript", "Desconhecido", 1024);
const livro2 = new Livro("Python", "Floresta", 25);

livro1.exibirInfo();
livro2.exibirInfo();
console.log();

// 2. Testando empréstimo
console.log("2. Testando emprestimo:");
livro1.emprestar();
livro1.exibirInfo();
console.log();

// 3. Tentando emprestar um livro que já está emprestado
console.log("3. Emprestando de novo o mesmo livro:");
livro1.emprestar();
console.log();

// 4. Testando devolução
console.log("4. Testando devolucao:");
livro1.devolver();
livro1.exibirInfo();
console.log();

// 5. Criando e exibindo dados do usuário
console.log("5. Dados do usuario:");
const usuario = new Usuario("Joao Silva", "joao@email.com", 25);
usuario.exibirDados();
console.log();

// "disponivel" só tem getter: ler pode, escrever não (descomente para ver o TS2540)
console.log(`${livro2.titulo} esta disponivel? ${livro2.disponivel}`);
// livro2.disponivel = false;

console.log();
console.log("=== FIM DO TESTE ===");
