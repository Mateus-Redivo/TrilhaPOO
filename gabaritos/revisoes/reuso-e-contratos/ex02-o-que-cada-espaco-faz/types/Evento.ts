export type Evento =
    | { tipo: "reserva"; grupo: string }
    | { tipo: "ajuste"; graus: number };
