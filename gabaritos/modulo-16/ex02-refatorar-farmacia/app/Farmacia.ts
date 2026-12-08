// Respostas do enunciado:
// 1. Bloco repetido: subtotal, desconto, total e a linha impressa.
// 2. Variáveis numeradas: nome, preco, quantidade, generico, subtotal,
//    desconto e total, de 1 a 3.
// 3. Números mágicos: 0.2 (genérico), 0.1 (compra grande) e 100 (limite).
import { ItemVenda } from "../model/ItemVenda.ts";

const itens = [
    new ItemVenda("Dipirona", 8.5, 3, true),
    new ItemVenda("Vitamina C", 45, 4, false),
    new ItemVenda("Protetor solar", 60, 1, false),
];

console.log("=== FARMACIA BEM BARATA ===\n");
for (const item of itens) {
    console.log(`${item}`);
}
const totalVenda = itens.reduce((soma, item) => soma + item.total(), 0);
console.log(`\nTotal da venda: R$ ${totalVenda.toFixed(2)}`);
