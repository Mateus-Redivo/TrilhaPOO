import { TicketInvalidoError } from "../exception/TicketInvalidoError.ts";
import { VagaOcupadaError } from "../exception/VagaOcupadaError.ts";
import { Estacionamento } from "../model/Estacionamento.ts";

const estacionamento = new Estacionamento();
estacionamento.entrar(12);

try {
    estacionamento.entrar(12);
} catch (erro) {
    if (!(erro instanceof VagaOcupadaError)) {
        throw erro;
    }
    console.log(`Falha na vaga ${erro.vaga}`);
}

estacionamento.sair("TK-012");

// Nada obriga este try, mas o ticket vem de fora do programa:
// um valor digitado errado não deve derrubar o sistema
for (const ticket of ["abc", "TK-099"]) {
    try {
        estacionamento.sair(ticket);
    } catch (erro) {
        if (!(erro instanceof TicketInvalidoError)) {
            throw erro;
        }
        console.log(`Erro: ${erro.message}`);
    }
}
