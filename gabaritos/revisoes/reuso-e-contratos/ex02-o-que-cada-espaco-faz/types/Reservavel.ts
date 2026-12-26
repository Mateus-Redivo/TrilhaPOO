export interface Reservavel {
    readonly nome: string;
    reservar(grupo: string): boolean;
}
