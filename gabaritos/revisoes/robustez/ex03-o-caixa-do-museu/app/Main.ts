import { createInterface } from "node:readline/promises";
import { LotacaoError } from "../exception/LotacaoError.ts";
import { TurnoNaoEncontradoError } from "../exception/TurnoNaoEncontradoError.ts";
import { Museu } from "../model/Museu.ts";
import { Turno } from "../model/Turno.ts";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const museu = new Museu([new Turno(1, "manha", 3), new Turno(2, "tarde", 10)]);

async function lerNumero(pergunta: string): Promise<number> {
    return Number((await rl.question(pergunta)).trim());
}

function explicar(erro: unknown): string {
    if (erro instanceof TurnoNaoEncontradoError || erro instanceof LotacaoError) {
        return erro.message;
    }
    throw erro;
}

async function reservar(): Promise<void> {
    const numero = await lerNumero("Turno: ");
    const quantidade = await lerNumero("Quantidade: ");
    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        console.log("A quantidade deve ser um inteiro positivo.");
        return;
    }
    try {
        museu.reservar(numero, quantidade);
        console.log("Reserva feita.");
    } catch (erro: unknown) {
        console.log(explicar(erro));
    }
}

function listar(): void {
    for (const turno of museu.turnos) {
        console.log(`${turno}`);
    }
}

let opcao = "";
while (opcao !== "0") {
    console.log("\n1 - Reservar | 2 - Listar | 0 - Sair");
    opcao = (await rl.question("Opcao: ")).trim();
    switch (opcao) {
        case "1":
            await reservar();
            break;
        case "2":
            listar();
            break;
        case "0":
            console.log("Ate mais.");
            break;
        default:
            console.log("Opcao invalida.");
    }
}
rl.close();
