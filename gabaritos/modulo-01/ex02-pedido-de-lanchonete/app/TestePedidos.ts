import type { Pedido } from "../types/Pedido.ts";
import { avancarStatus, resumirPedido } from "../util/pedidos.ts";

const pedidos: Pedido[] = [
    {
        numero: 1,
        cliente: "Ana",
        itens: [
            { nome: "X-Burger", quantidade: 2, precoUnitario: 12.5 },
            { nome: "Suco", quantidade: 1, precoUnitario: 6 },
        ],
        status: "aberto",
    },
    {
        numero: 2,
        cliente: "Bruno",
        itens: [{ nome: "Pastel", quantidade: 3, precoUnitario: 7 }],
        status: "pago",
        observacao: "sem cebola",
    },
    {
        numero: 3,
        cliente: "Carla",
        itens: [{ nome: "Cafe", quantidade: 2, precoUnitario: 4.5 }],
        status: "cancelado",
    },
];

console.log("=== Antes ===");
for (const pedido of pedidos) {
    console.log(resumirPedido(pedido));
}

for (const pedido of pedidos) {
    pedido.status = avancarStatus(pedido.status);
}

console.log("\n=== Depois de avancar o status ===");
for (const pedido of pedidos) {
    console.log(resumirPedido(pedido));
    if (pedido.observacao !== undefined) {
        console.log(`  Observacao: ${pedido.observacao}`);
    }
}
