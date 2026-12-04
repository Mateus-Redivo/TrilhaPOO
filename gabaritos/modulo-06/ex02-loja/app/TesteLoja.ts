import { Loja } from "../model/Loja.ts";
import { Produto } from "../model/Produto.ts";

// 1. Dois produtos válidos e uma loja
const caderno = new Produto("Caderno", 25.9, 10);
const caneta = new Produto("Caneta", 3.5, 100);
const loja = new Loja("Papelaria Central", caderno, caneta);

// 2. Estoque inicial
loja.exibirEstoque();

// 3. Venda válida
console.log();
loja.venderUnidades(caderno, 4);

// 4. Venda maior que o estoque: deve recusar
loja.venderUnidades(caderno, 50);
loja.venderUnidades(caderno, -3);

// 5. Produto com preço inválido nasce com valor seguro
console.log();
const invalido = new Produto("Borracha", -5.0, 20);
console.log(`Produto com preco invalido nasceu como: ${invalido}`);

// 6. Estoque final
console.log();
loja.exibirEstoque();
