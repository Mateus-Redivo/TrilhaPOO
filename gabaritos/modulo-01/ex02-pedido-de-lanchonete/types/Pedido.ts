import type { ItemPedido } from "./ItemPedido.ts";
import type { StatusPedido } from "./StatusPedido.ts";

export interface Pedido {
    readonly numero: number;
    cliente: string;
    itens: ItemPedido[];
    status: StatusPedido;
    observacao?: string;
}
