export interface Conectavel {
    readonly nome: string;
    readonly rede: string | undefined;
    conectar(rede: string): void;
    desconectar(): void;
}
