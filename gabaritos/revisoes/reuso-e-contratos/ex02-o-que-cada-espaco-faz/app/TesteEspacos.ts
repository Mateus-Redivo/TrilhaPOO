import { Auditorio } from "../model/Auditorio.ts";
import { Jardim } from "../model/Jardim.ts";
import { ReservaTecnica } from "../model/ReservaTecnica.ts";
import type { Climatizado } from "../types/Climatizado.ts";
import type { Evento } from "../types/Evento.ts";
import type { Reservavel } from "../types/Reservavel.ts";

const auditorio = new Auditorio();
const reservaveis: Reservavel[] = [auditorio, new Jardim()];
const climatizados: Climatizado[] = [auditorio, new ReservaTecnica()];
const eventos: Evento[] = [
    { tipo: "reserva", grupo: "Sol" },
    { tipo: "ajuste", graus: 21 },
    { tipo: "reserva", grupo: "Mar" },
];

for (const evento of eventos) {
    switch (evento.tipo) {
        case "reserva":
            for (const espaco of reservaveis) {
                const resultado = espaco.reservar(evento.grupo) ? "reservado" : "ocupado";
                console.log(`${espaco.nome} para ${evento.grupo}: ${resultado}`);
            }
            break;
        case "ajuste":
            for (const espaco of climatizados) {
                espaco.ajustar(evento.graus);
            }
            break;
    }
}
