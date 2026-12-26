import { LotacaoError } from "../exception/LotacaoError.ts";
import { ReservaError } from "../exception/ReservaError.ts";
import { Turno } from "../model/Turno.ts";

function reservarParaEscola(turno: Turno, escola: string, n: number): void {
    try {
        turno.reservar(n);
        console.log(`${escola}: ${n} vaga(s) reservada(s)`);
    } catch (erro: unknown) {
        if (erro instanceof LotacaoError) {
            throw new ReservaError(escola, erro);
        }
        throw erro;
    }
}

function tentar(turno: Turno, escola: string, n: number): void {
    try {
        reservarParaEscola(turno, escola, n);
    } catch (erro: unknown) {
        if (erro instanceof ReservaError && erro.cause instanceof LotacaoError) {
            console.log(`${erro.message}: ${erro.cause.message}.`);
        } else if (erro instanceof RangeError) {
            console.log(erro.message);
        } else {
            throw erro;
        }
    } finally {
        console.log(`Vagas: ${turno.vagas}`);
    }
}

const turno = new Turno(30);
tentar(turno, "Escola Sol", 20);
tentar(turno, "Escola Mar", 15);
tentar(turno, "Escola Lua", 0);
tentar(turno, "Escola Rio", 10);
