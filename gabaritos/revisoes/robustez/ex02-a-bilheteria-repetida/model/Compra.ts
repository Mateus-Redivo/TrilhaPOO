import type { Categoria } from "../types/Categoria.ts";

const PRECO = 20;
const MINIMO_DO_GRUPO = 4;
const ABATIMENTO_DO_GRUPO = 8;
const FATOR: Record<Categoria, number> = { comum: 1, estudante: 0.5, idoso: 0.4 };

export class Compra {
    readonly cliente: string;
    readonly categoria: Categoria;
    readonly quantidade: number;

    constructor(cliente: string, categoria: Categoria, quantidade: number) {
        this.cliente = cliente;
        this.categoria = categoria;
        this.quantidade = quantidade;
    }

    total(): number {
        const comDesconto = this.quantidade * PRECO * FATOR[this.categoria];
        // O abatimento do grupo vem depois do fator: trocar a ordem muda o resultado
        return this.quantidade >= MINIMO_DO_GRUPO ? comDesconto - ABATIMENTO_DO_GRUPO : comDesconto;
    }

    imprimir(): void {
        console.log(`Cliente: ${this.cliente}`);
        console.log(`Entradas: ${this.quantidade}`);
        console.log(`Total: R$ ${this.total().toFixed(2)}`);
        console.log("---");
    }
}
