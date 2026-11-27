import type { Categoria } from "./Categoria.ts";

export interface Produto {
    readonly codigo: number;
    nome: string;
    preco: number;
    categoria: Categoria;
    desconto?: number; // percentual de 0 a 100; ausente = sem desconto
}
