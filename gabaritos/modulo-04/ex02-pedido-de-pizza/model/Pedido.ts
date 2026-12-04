import { Pizza } from "./Pizza.ts";

export class Pedido {
    private numeroDoPedido: number;
    private pizza1: Pizza;
    private pizza2: Pizza;

    // As pizzas chegam prontas: o Pedido não cria nenhuma Pizza sozinho
    constructor(numeroDoPedido: number, pizza1: Pizza, pizza2: Pizza) {
        this.numeroDoPedido = numeroDoPedido;
        this.pizza1 = pizza1;
        this.pizza2 = pizza2;
    }

    calcularTotalDeFatias(): number {
        return this.pizza1.obterQuantidadeFatias() + this.pizza2.obterQuantidadeFatias();
    }

    exibirPedido(): void {
        console.log(`Pedido #${this.numeroDoPedido}:`);
        this.pizza1.exibirDados();
        this.pizza2.exibirDados();
    }
}
