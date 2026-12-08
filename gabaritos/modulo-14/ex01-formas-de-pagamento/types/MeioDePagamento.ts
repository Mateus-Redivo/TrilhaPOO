export interface MeioDePagamento {
    readonly descricao: string;
    valorAPagar(): number;
}
