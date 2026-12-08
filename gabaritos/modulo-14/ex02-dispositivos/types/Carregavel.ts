export interface Carregavel {
    readonly nome: string;
    readonly bateria: number;
    carregar(minutos: number): void;
}
