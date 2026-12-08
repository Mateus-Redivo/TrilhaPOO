import { ProdutoImportado } from "../model/ProdutoImportado.ts";
import { Cambio } from "../util/Cambio.ts";

const fone = new ProdutoImportado("Fone de Ouvido", 45);
const teclado = new ProdutoImportado("Teclado Mecanico", 89.9);

fone.exibirPrecoConvertido();
teclado.exibirPrecoConvertido();

// Sem "new Cambio()": o método é da classe
const emDolares = Cambio.paraDolares(100);
console.log(`R$ 100.00 equivalem a US$ ${emDolares.toFixed(2)}`);
