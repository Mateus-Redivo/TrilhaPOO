import type { Produto } from "../types/Produto.ts";

// Aplica o desconto (se houver) sobre o preço. Sem desconto, o preço não muda.
export function precoFinal(produto: Produto): number {
    const desconto = produto.desconto ?? 0;
    return produto.preco * (1 - desconto / 100);
}

export function descreverProduto(produto: Produto): string {
    return `#${produto.codigo} ${produto.nome} (${produto.categoria}): R$ ${precoFinal(produto).toFixed(2)}`;
}
