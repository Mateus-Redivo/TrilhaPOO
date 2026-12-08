// CÓDIGO INICIAL. A sua missão está em EXERCICIO-01-recibo-de-compra.md.
console.log("=== RECIBO ===\n");

const nome1 = "Caderno";
const preco1 = 12.9;
const quantidade1 = 3;
const subtotal1 = preco1 * quantidade1;
console.log(`${nome1} x${quantidade1} = R$ ${subtotal1.toFixed(2)}`);

const nome2 = "Caneta";
const preco2 = 2.5;
const quantidade2 = 5;
const subtotal2 = preco2 * quantidade2;
console.log(`${nome2} x${quantidade2} = R$ ${subtotal2.toFixed(2)}`);

const nome3 = "Mochila";
const preco3 = 89.9;
const quantidade3 = 1;
const subtotal3 = preco3 * quantidade3;
console.log(`${nome3} x${quantidade3} = R$ ${subtotal3.toFixed(2)}`);

const total = subtotal1 + subtotal2 + subtotal3;
console.log(`\nTotal: R$ ${total.toFixed(2)}`);
