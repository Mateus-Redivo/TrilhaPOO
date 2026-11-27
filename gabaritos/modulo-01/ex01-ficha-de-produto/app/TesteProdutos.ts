import type { Produto } from "../types/Produto.ts";
import { descreverProduto, precoFinal } from "../util/produtos.ts";

const produtos: Produto[] = [
    { codigo: 1, nome: "Leite", preco: 5.5, categoria: "alimento" },
    { codigo: 2, nome: "Detergente", preco: 3, categoria: "limpeza", desconto: 10 },
    { codigo: 3, nome: "Sabonete", preco: 2.5, categoria: "higiene" },
    { codigo: 4, nome: "Arroz 5kg", preco: 28, categoria: "alimento", desconto: 25 },
];

let total = 0;
for (const produto of produtos) {
    console.log(descreverProduto(produto));
    total += precoFinal(produto);
}
console.log(`Total da compra: R$ ${total.toFixed(2)}`);
