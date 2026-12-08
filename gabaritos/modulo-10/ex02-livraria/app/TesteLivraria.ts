import { Livraria } from "../model/Livraria.ts";
import { Livro } from "../model/Livro.ts";

const livraria = new Livraria();
livraria.cadastrar(new Livro("9788535902778", "Dom Casmurro", "Machado de Assis"));
livraria.cadastrar(new Livro("9788525406958", "O Cortico", "Aluisio Azevedo"));
livraria.cadastrar(new Livro("9788535911015", "Iracema", "Jose de Alencar"));

console.log("--- Catalogo ---");
for (const livro of livraria.livros) {
    console.log(`${livro}`);
}

const mesmoIsbn = new Livro("9788535902778", "D. Casmurro", "M. de Assis");
const outroIsbn = new Livro("0000000000000", "Inexistente", "Ninguem");
console.log(`\npossui(isbn existente) -> ${livraria.possui(mesmoIsbn)}`);
console.log(`possui(isbn inexistente) -> ${livraria.possui(outroIsbn)}`);
console.log(`includes(isbn existente) -> ${livraria.livros.includes(mesmoIsbn)}`);

if (!livraria.cadastrar(mesmoIsbn)) {
    console.log(`\nLivro com isbn ${mesmoIsbn.isbn} ja esta cadastrado. Cadastro recusado.`);
}
