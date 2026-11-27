import type { Pedido } from "../types/Pedido.ts";
import type { StatusPedido } from "../types/StatusPedido.ts";

export function calcularTotal(pedido: Pedido): number {
    let total = 0;
    for (const item of pedido.itens) {
        total += item.quantidade * item.precoUnitario;
    }
    return total;
}

// O tsc confere que o switch cobre TODOS os valores de StatusPedido:
// se um dia surgir um status novo e você esquecer de tratá-lo aqui, ele avisa.
export function descreverStatus(status: StatusPedido): string {
    switch (status) {
        case "aberto":
            return "Aguardando pagamento";
        case "pago":
            return "Em preparo";
        case "entregue":
            return "Entregue";
        case "cancelado":
            return "Cancelado";
    }
}

// Avança o pedido para a próxima etapa. Entregue e cancelado são estados finais.
export function avancarStatus(status: StatusPedido): StatusPedido {
    switch (status) {
        case "aberto":
            return "pago";
        case "pago":
            return "entregue";
        case "entregue":
            return "entregue";
        case "cancelado":
            return "cancelado";
    }
}

export function resumirPedido(pedido: Pedido): string {
    const total = calcularTotal(pedido).toFixed(2);
    return `Pedido #${pedido.numero} - ${pedido.cliente}: ${pedido.itens.length} item(ns), total R$ ${total} [${descreverStatus(pedido.status)}]`;
}
