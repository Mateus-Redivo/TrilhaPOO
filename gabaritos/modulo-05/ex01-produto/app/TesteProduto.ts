import { Produto } from "../model/Produto.ts";

console.log("=== LOJA ===");

// 1. Dois produtos diferentes
const caderno = new Produto("Caderno", 25.9, 10);
const caneta = new Produto("Caneta", 3.5, 100);

// 2. Impressão via toString (o template literal chama toString sozinho)
console.log(`${caderno}`);
console.log(`${caneta}`);

// 3. Venda normal
console.log();
caderno.vender(4);
console.log(`${caderno}`);

// 4. Venda maior que o estoque: nada muda, só avisa
console.log();
caderno.vender(50);

// 5. Valor total em estoque
console.log();
console.log(`Valor total em estoque de ${caderno.nome}: R$ ${caderno.calcularValorTotal().toFixed(2)}`);
console.log(`Valor total em estoque de ${caneta.nome}: R$ ${caneta.calcularValorTotal().toFixed(2)}`);

// Os setters existem para preço e quantidade
caneta.preco = 4;
caneta.quantidade = 80;
console.log();
console.log(`${caneta}`);
