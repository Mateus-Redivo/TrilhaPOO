export interface Reproduzivel {
    tocar(): void;
    pausar(): void;
}

// Interface não guarda valor: a constante é exportada ao lado do contrato
export const VOLUME_MAXIMO = 100;
