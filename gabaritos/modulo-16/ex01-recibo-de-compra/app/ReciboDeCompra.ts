function calcularSubtotal(preco: number, quantidade: number): number {
    return preco * quantidade;
}

// Devolve o subtotal para quem chamou somar
function imprimirItem(nome: string, preco: number, quantidade: number): number {
    const subtotal = calcularSubtotal(preco, quantidade);
    console.log(`${nome} x${quantidade} = R$ ${subtotal.toFixed(2)}`);
    return subtotal;
}

console.log("=== RECIBO ===\n");

let total = 0;
total += imprimirItem("Caderno", 12.9, 3);
total += imprimirItem("Caneta", 2.5, 5);
total += imprimirItem("Mochila", 89.9, 1);

console.log(`\nTotal: R$ ${total.toFixed(2)}`);
