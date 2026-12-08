// CÓDIGO INICIAL. A sua missão está em EXERCICIO-02-refatorar-farmacia.md.
console.log("=== FARMACIA BEM BARATA ===\n");

const nome1 = "Dipirona";
const preco1 = 8.5;
const quantidade1 = 3;
const generico1 = true;
const subtotal1 = preco1 * quantidade1;
let desconto1;
if (generico1) {
    desconto1 = subtotal1 * 0.2;
} else if (subtotal1 > 100) {
    desconto1 = subtotal1 * 0.1;
} else {
    desconto1 = 0;
}
const total1 = subtotal1 - desconto1;
console.log(`${nome1} x${quantidade1}: R$ ${total1.toFixed(2)} (desconto R$ ${desconto1.toFixed(2)})`);

const nome2 = "Vitamina C";
const preco2 = 45;
const quantidade2 = 4;
const generico2 = false;
const subtotal2 = preco2 * quantidade2;
let desconto2;
if (generico2) {
    desconto2 = subtotal2 * 0.2;
} else if (subtotal2 > 100) {
    desconto2 = subtotal2 * 0.1;
} else {
    desconto2 = 0;
}
const total2 = subtotal2 - desconto2;
console.log(`${nome2} x${quantidade2}: R$ ${total2.toFixed(2)} (desconto R$ ${desconto2.toFixed(2)})`);

const nome3 = "Protetor solar";
const preco3 = 60;
const quantidade3 = 1;
const generico3 = false;
const subtotal3 = preco3 * quantidade3;
let desconto3;
if (generico3) {
    desconto3 = subtotal3 * 0.2;
} else if (subtotal3 > 100) {
    desconto3 = subtotal3 * 0.1;
} else {
    desconto3 = 0;
}
const total3 = subtotal3 - desconto3;
console.log(`${nome3} x${quantidade3}: R$ ${total3.toFixed(2)} (desconto R$ ${desconto3.toFixed(2)})`);

const totalVenda = total1 + total2 + total3;
console.log(`\nTotal da venda: R$ ${totalVenda.toFixed(2)}`);
