import { createInterface } from "node:readline/promises";
import { Exposicao } from "../model/Exposicao.ts";
import { Teclado } from "../util/Teclado.ts";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const teclado = new Teclado(rl);
const exposicoes = new Map<string, Exposicao>();

async function cadastrar(): Promise<void> {
    const nome = await teclado.lerTexto("Nome: ");
    if (exposicoes.has(nome)) {
        console.log("Exposicao ja cadastrada.");
        return;
    }
    exposicoes.set(nome, new Exposicao(nome));
    console.log("Exposicao cadastrada.");
}

async function reservar(): Promise<void> {
    const exposicao = exposicoes.get(await teclado.lerTexto("Nome: "));
    if (exposicao === undefined) {
        console.log("Exposicao nao encontrada.");
        return;
    }
    const n = await teclado.lerInteiro("Vagas: ", 1, 20);
    console.log(exposicao.reservar(n) ? "Reserva feita." : "Nao ha vagas suficientes.");
}

function listar(): void {
    if (exposicoes.size === 0) {
        console.log("Nenhuma exposicao.");
        return;
    }
    for (const exposicao of exposicoes.values()) {
        console.log(`${exposicao}`);
    }
}

let opcao = -1;
while (opcao !== 0) {
    console.log("\n1 - Nova exposicao | 2 - Reservar | 3 - Listar | 0 - Sair");
    opcao = await teclado.lerInteiro("Opcao: ", 0, 3);
    switch (opcao) {
        case 1:
            await cadastrar();
            break;
        case 2:
            await reservar();
            break;
        case 3:
            listar();
            break;
        default:
            console.log("Ate mais.");
    }
}
rl.close();
